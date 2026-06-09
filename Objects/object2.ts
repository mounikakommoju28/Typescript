interface library
{
    Name : string,
    Librarian : string,
    publishers : number
    Reader : {
        Name : string,
        email : string,
        Phone : number,
        membership : boolean
    },
    Book : {
        Author : string,
        publisher : string,
        No_of_copies : number,
        language : string,
        genre : string
    }

}

let lib_info : library = 
{
   Name : "janatha library",
    Librarian : "sandeep",
    publishers : 3,
    Reader : {
        Name : "murthy",
        email : "trmurthy@gmail.com",
        Phone : 354666890876,
        membership : true
    },
    Book : {
        Author : "rk narayan",
        publisher : "murthy j s",
        No_of_copies : 35,
        language : "Tamil",
        genre : "fiction"
    }
}

//console.log("publishers" in lib_info);

//console.log(Object.keys(lib_info));

console.log(Object.values(lib_info));