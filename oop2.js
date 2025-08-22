class Bank{

accountDetails={

1000: {acno: 1000, username: "uscrone", password: "userone", blance: 50000},

1001: {acno: 1001, username: "usertwo", password:"usertwo", blance:5000},

1002: {acno: 1002, username: "userthree", password: "userthree", blance: 10000},

1003: {acno:1003, username: "userfour", password: "userfour", blance:6000},
}

}


// validate account number function

validateAccount(accno)
{
    return      this.accountDetils.hasOwnProperty(accno)?true:false
}


// authentiate account function

  authenticateAccount(acno, password)
  {

    if(this.validateAccout(accno)){

        if (this.accountDetails[acno].password==password) {
        console.log("authentication successfull");
        
      }
        else{
            console.log("authentication failed invalid password");
            
        }
    }
        else{
            console.log("valid password");
            
        }

  } 
        

// balance enquiry function

balanceEnquiry(accno)
{
    if(this.validateAccount(acno)){
        console.log(`Account ${accno} balance is ${this.accountDetals[accno].blance}`);
        
    }
else{
    console.log("invalid account");
    
}
}

// funtion for fund transfer

fundTransfer(fromaccno,toaccno,amount)
{

    if(this.validateAccount(fromaccno)&& this.validateAccount(toaccno)){
        if(this.accountDetils[fromaccno].balance >= amount){


            console.log("--------------before transaction--------------");
            this.balanceEnquiry(fromacco)
            this.balanceEnquiry(toaccno)
            this.accountDetails[fromaccno].balance -= amount
            this.accountDetails[toaccno].balance += amount
                console.log("transaction completed successfully");

                console.log("---------after transaction----------");
                this.balanceEnquiry(fromaccno)
                this.balanceEnquiry(toaccno)  
            
        }
        else {
            console.log("insufficient balance");
        }
    }
    else {
        console.log("invalid fromaccno / toaccno");
        
    }
}

// 


const accNholder=new bank()
// console.log(accNholder.validateAccount(1000)?'valid account':'invalid acount');
