$(document).ready(function(){
	$('#submit').click(function(){	
		var $this = $(this),
			$rsslk = $('#rss-lk'),
			$n = $('#n');
		var isn = ($n.length ? true : false);

		if( $('#flux').val() !== ''){
			$this.attr('disabled', 'disabled');
			$('html, body').scrollTo($rsslk, 'fast');
			$rsslk.html("<span class='ajax-loader'></span><span class=''>Génération en cours</span>");

			setTimeout(function(){
				$.ajax({
					type: 'POST',
					url: 'generate.php',
					data: $('#contact_form').serialize()+'&isAjax=true&t='+$('meta[name="csrf-token"]').attr('content'),
					headers : {
				        'CsrfToken': $('meta[name="csrf-token"]').attr('content')
				    },
					success: function(data) {
						$this.removeAttr('disabled');
						if(!data || !data.sucess){
							$rsslk.empty();
							show_msg(data.message);
						}else{
							$rsslk.html("<br /><br /><a class='btn btn-primary' id='n' href='"+data['data'].file+"' target='_blank'>"+data.message+"</a>");
							if(isn){
								$n = $('#n');
								$n.html(
									$n.text().replace('le lien RSS', 'le NOUVEAU lien RSS')
								);
								if($n.hasClass('btn-primary')){
									$n.removeClass('btn-primary').addClass('btn-info');
								}else{
									$n.removeClass('btn-info').addClass('btn-primary');
								}
							}
						}

						
					},
					error: function(){
						show_msg("Impossible de réaliser le traitement distant.");
					}
				});
			}, 1000);		
			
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
