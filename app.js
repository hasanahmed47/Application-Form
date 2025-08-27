function genapp(){
    let types=document.getElementById('app').value;
    let names=document.getElementById('name').value;
    let reci=document.getElementById('Recipent').value;
    let sub=document.getElementById('subject').value;
    let reason=document.getElementById('reason').value;
    let dates=document.getElementById('date').value;
    let output=document.getElementById('output');

    // console.log(types);
    // console.log(names);
    // console.log(reci);
    // console.log(sub);
    // console.log(reason);
    // console.log(dates);

    let body = "";

    if(types === "sick leave"){
        body = `I am feeling unwell and will not be able to attend because ${reason} today. I kindly request a sick leave for ${dates} to take rest and recover. I will keep you informed if I need more time to recover. Thank you for your understanding.`;
    }
    else if(types === "fee concassion"){  
        body = `I am writing to respectfully request a fee concession due to ${reason}. I am a hardworking and dedicated student, and a fee concession would greatly support me in continuing my education without burdening my family. I kindly ask you to consider my request and grant me relief in the school/college fees.`;
    }
    else if(types === "picnic leave"){
        body = `I would like to request a leave on ${dates} as I plan to go on a family picnic. It is a personal outing, and I kindly ask for your permission to be excused from work on that day. I assure you I will complete any missed work as soon as possible.`;
    }

    output.innerHTML = `
        <div>
            <p>To</p>
            <p>The</p>
            <p>Principle;</p>
            <p>Dear ${reci},</p>
            <p><strong>Subject:</strong> ${sub}</p>
            <p><strong>Date:</strong> ${dates}</p>
            <p>${body}</p>
            <p>Thank you for your consideration.</p>
            <p>Sincerely,</p>
            <p>${names}</p>
        </div>
    `;
   
}


genapp();

