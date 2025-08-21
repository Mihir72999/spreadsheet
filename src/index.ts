import {  google } from 'googleapis';
import Google from './module/credential';
import ReadSheet from './module/readSheet';
import express , {type Express} from 'express';
const app:Express = express();



app.get('/',async(req:express.Request,res:express.Response)=>{
    const FILE_PATH = 'credentials.json'; // Replace with your actual key file path
    const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];
    const SPREADSHEETID = '1Vbc2Kpp_kAkGLH5UEYg8VMZsOJF2eqGleq8FEjDQLZM'; // Replace with your actual spreadsheet ID
    const RANGE = 'Sheet1!A1:C4'; // Replace with your actual range
    const credential = new Google(FILE_PATH, SCOPES,google);
    const readSheet = new ReadSheet(credential, SPREADSHEETID, RANGE);
    const data = await readSheet.read();
    console.log('Reading data from Google Sheets...')
    const obj = {} as Record<string, string>;
     data?.forEach((row: string[]) => {
        const rows = row.join(', ');
        const header = row[0];
        obj[header] = rows;
    })
    res.send(obj);
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 
