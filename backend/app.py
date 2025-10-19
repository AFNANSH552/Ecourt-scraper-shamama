from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
import json
import re
from datetime import datetime
import io
import base64
from reportlab.lib.pagesizes import letter, A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT

app = Flask(__name__)
CORS(app)

BASE_URL = "https://services.ecourts.gov.in/ecourtindia_v6/"
session = requests.Session()
session.headers.update({
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
})

@app.route('/api/states', methods=['GET'])
def get_states():
    """Fetch list of states from eCourts"""
    try:
        url = BASE_URL + "?p=cause_list/"
        response = session.get(url)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        state_select = soup.find('select', {'id': 'state_code'})
        if not state_select:
            return jsonify({'error': 'Could not find state dropdown'}), 404
        
        states = []
        for option in state_select.find_all('option'):
            value = option.get('value', '').strip()
            text = option.text.strip()
            if value and value != '0':
                states.append({'code': value, 'name': text})
        
        return jsonify({'states': states})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/districts', methods=['POST'])
def get_districts():
    """Fetch districts for a given state"""
    try:
        data = request.json
        state_code = data.get('state_code')
        
        if not state_code:
            return jsonify({'error': 'State code is required'}), 400
        
        url = BASE_URL + "includes/get_data.php"
        params = {
            'state_code': state_code,
            'action': 'getDistrict'
        }
        
        response = session.get(url, params=params)
        districts_data = response.json()
        
        districts = []
        for district in districts_data:
            if isinstance(district, dict):
                districts.append({
                    'code': district.get('district_code', ''),
                    'name': district.get('district_name', '')
                })
        
        return jsonify({'districts': districts})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/court-complexes', methods=['POST'])
def get_court_complexes():
    """Fetch court complexes for a district"""
    try:
        data = request.json
        state_code = data.get('state_code')
        district_code = data.get('district_code')
        
        if not state_code or not district_code:
            return jsonify({'error': 'State and district codes are required'}), 400
        
        url = BASE_URL + "includes/get_data.php"
        params = {
            'state_code': state_code,
            'dist_code': district_code,
            'action': 'getCourtComplex'
        }
        
        response = session.get(url, params=params)
        complexes_data = response.json()
        
        complexes = []
        for complex_item in complexes_data:
            if isinstance(complex_item, dict):
                complexes.append({
                    'code': complex_item.get('court_complex_code', ''),
                    'name': complex_item.get('court_complex_name', '')
                })
        
        return jsonify({'complexes': complexes})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/courts', methods=['POST'])
def get_courts():
    """Fetch courts for a court complex"""
    try:
        data = request.json
        state_code = data.get('state_code')
        district_code = data.get('district_code')
        complex_code = data.get('complex_code')
        
        if not all([state_code, district_code, complex_code]):
            return jsonify({'error': 'All codes are required'}), 400
        
        url = BASE_URL + "includes/get_data.php"
        params = {
            'state_code': state_code,
            'dist_code': district_code,
            'court_complex_code': complex_code,
            'action': 'getCourt'
        }
        
        response = session.get(url, params=params)
        courts_data = response.json()
        
        courts = []
        for court in courts_data:
            if isinstance(court, dict):
                courts.append({
                    'code': court.get('court_code', ''),
                    'name': court.get('court_name', '')
                })
        
        return jsonify({'courts': courts})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/cause-list', methods=['POST'])
def get_cause_list():
    """Fetch cause list for specified court and date"""
    try:
        data = request.json
        state_code = data.get('state_code')
        district_code = data.get('district_code')
        complex_code = data.get('complex_code')
        court_code = data.get('court_code')
        date_str = data.get('date')
        
        if not all([state_code, district_code, complex_code, court_code, date_str]):
            return jsonify({'error': 'All parameters are required'}), 400
        
        # Format date
        date_obj = datetime.strptime(date_str, '%Y-%m-%d')
        formatted_date = date_obj.strftime('%d-%m-%Y')
        
        url = BASE_URL + "includes/get_data.php"
        params = {
            'state_code': state_code,
            'dist_code': district_code,
            'court_complex_code': complex_code,
            'court_code': court_code,
            'causelist_date': formatted_date,
            'action': 'getCauseList'
        }
        
        response = session.get(url, params=params)
        cause_list_data = response.json()
        
        return jsonify({
            'date': formatted_date,
            'cause_list': cause_list_data,
            'total_cases': len(cause_list_data) if isinstance(cause_list_data, list) else 0
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/cause-list-pdf', methods=['POST'])
def generate_cause_list_pdf():
    """Generate PDF for cause list"""
    try:
        data = request.json
        cause_list = data.get('cause_list', [])
        court_name = data.get('court_name', 'Court')
        date_str = data.get('date', '')
        
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4)
        elements = []
        styles = getSampleStyleSheet()
        
        # Title
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=16,
            textColor=colors.HexColor('#1a1a1a'),
            spaceAfter=30,
            alignment=TA_CENTER
        )
        
        title = Paragraph(f"<b>Cause List - {court_name}</b>", title_style)
        elements.append(title)
        elements.append(Paragraph(f"<b>Date:</b> {date_str}", styles['Normal']))
        elements.append(Spacer(1, 0.3*inch))
        
        if not cause_list:
            elements.append(Paragraph("No cases listed for this date.", styles['Normal']))
        else:
            # Table headers
            table_data = [['Sr. No.', 'Case Number', 'Case Type', 'Petitioner', 'Respondent']]
            
            for idx, case in enumerate(cause_list, 1):
                row = [
                    str(idx),
                    case.get('case_number', 'N/A'),
                    case.get('case_type', 'N/A'),
                    case.get('petitioner', 'N/A')[:30],
                    case.get('respondent', 'N/A')[:30]
                ]
                table_data.append(row)
            
            table = Table(table_data, colWidths=[0.8*inch, 1.5*inch, 1.5*inch, 2*inch, 2*inch])
            table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 10),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
                ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
                ('GRID', (0, 0), (-1, -1), 1, colors.black),
                ('FONTSIZE', (0, 1), (-1, -1), 8),
            ]))
            
            elements.append(table)
        
        doc.build(elements)
        buffer.seek(0)
        
        return send_file(
            buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name=f'cause_list_{date_str}.pdf'
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/all-courts-cause-list', methods=['POST'])
def get_all_courts_cause_list():
    """Fetch cause lists for all courts in a complex"""
    try:
        data = request.json
        state_code = data.get('state_code')
        district_code = data.get('district_code')
        complex_code = data.get('complex_code')
        date_str = data.get('date')
        
        if not all([state_code, district_code, complex_code, date_str]):
            return jsonify({'error': 'All parameters are required'}), 400
        
        # First get all courts in the complex
        courts_url = BASE_URL + "includes/get_data.php"
        courts_params = {
            'state_code': state_code,
            'dist_code': district_code,
            'court_complex_code': complex_code,
            'action': 'getCourt'
        }
        
        courts_response = session.get(courts_url, params=courts_params)
        courts_data = courts_response.json()
        
        date_obj = datetime.strptime(date_str, '%Y-%m-%d')
        formatted_date = date_obj.strftime('%d-%m-%Y')
        
        all_cause_lists = []
        
        for court in courts_data:
            if isinstance(court, dict):
                court_code = court.get('court_code', '')
                court_name = court.get('court_name', '')
                
                # Fetch cause list for each court
                cause_list_params = {
                    'state_code': state_code,
                    'dist_code': district_code,
                    'court_complex_code': complex_code,
                    'court_code': court_code,
                    'causelist_date': formatted_date,
                    'action': 'getCauseList'
                }
                
                cause_list_response = session.get(courts_url, params=cause_list_params)
                cause_list = cause_list_response.json()
                
                all_cause_lists.append({
                    'court_code': court_code,
                    'court_name': court_name,
                    'cause_list': cause_list,
                    'total_cases': len(cause_list) if isinstance(cause_list, list) else 0
                })
        
        return jsonify({
            'date': formatted_date,
            'courts': all_cause_lists,
            'total_courts': len(all_cause_lists)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)