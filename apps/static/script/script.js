$(document).ready(function(){
    $("#btn").on('click',function(){
        let name = $("#name").val();
        $("#nme").text(name);
        let age = $("#age").val();
        $("#dage").text(age);
        let num = $("#number").val();
        $("#num").text(num);
        let mail = $("#mail").val();
        $("#dmail").text(mail);

        $(".container").css("display", "block");

    });
    $("#cls").on('click',function(){
        $(".container").css("display", "none");
    });

    $("#cnf").on('click',function(){
        let all = new FormData();
        let name = $("#nme").text();
        let age = $("#dage").text();
        let num = $("#num").text();
        let mail = $("#dmail").text();
        console.log("all")
        all.append('Name',name);
        all.append('Age',Number(age));
        all.append('Number',Number(num));
        all.append('Email',mail);
        all.append('csrfmiddlewaretoken','{{ csrf_token }}');
        
        $.ajax({
            url : 'confirm/',
            type : 'POST',
            data : all,
            processData : false,
            contentType : false,
            success : function(){
                alert("Enteries Confirmed")
            },
            error : function(){
                alert("Enteries Error ")
            }
        });

    });
})