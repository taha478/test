
        const mails = [
            {
                pic: "images/avatar3.png",
                name: "Borge Refsnes",
                date: "Sep 27, 2015",
                subject: "Remember Me",
                mailbody: "Hello, i just wanted to let you know that i'll be home at lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            },
            {
                pic: "images/avatar5.png",
                name: "Jane Doe",
                date: "Sep 25, 2015",
                subject: "None",
                mailbody: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            },
            {
                pic: "images/avatar2.png",
                name: "John Doe",
                date: "Sep 23, 2015",
                subject: "None",
                mailbody: "Welcome."


            }
        ];
        const mailpic = document.getElementById("pic");
        const mailfrom = document.getElementById("from");
        const person1 = document.getElementById("person1");
        const person2 = document.getElementById("person2");
        const person3 = document.getElementById("person3");
        function getMail(i) {
            mailpic.src = mails[i].pic;
            mailfrom.innerHTML = mails[i].name;

        }
        getMail(0);
        person1.innerHTML = mails[0].name;
        person2.innerHTML = mails[1].name;
        person3.innerHTML = mails[2].name;

