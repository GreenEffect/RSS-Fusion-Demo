$(document).ready(function(){
	$('#submit').click(function(event){	
		if ( $('#flux').val() != ''){
			$.ajax({
				type: 'POST',
				url: 'generate.php',
				data: $('#contact_form').serialize(),
				success: function(data) {
					if(!data || !data.sucess){
						show_msg(data.message);
					}else{
						$('#rss-lk').html("<br /><br /><a class='btn btn-primary' href='"+data['data'].file+"' target='_blank'>"+data.message+"</a>");
					}

					$('html, body').scrollTo( $('#rss-lk'), 'fast' );
				},
				error: function(){
					show_msg("Impossible de réaliser le traitement distant.");
				}
			});
		} else {
			show_msg("Merci de renseigner au moins une URL de flux RSS");
		}
	});
});


function show_msg(msg) {
	$('html, body').scrollTo( $('#ajax-message'), 'fast' );
	if(msg === ""){
		msg = "Une erreur est survenue";
	}
	$('#ajax-message').css('display','block').html(msg);	
}
