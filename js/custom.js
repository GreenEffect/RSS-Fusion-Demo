$(document).ready(function(){
	$('#submit').click(function(){	
		var $this = $(this),
			$rsslk = $('#rss-lk'),
			$n = $('#n');
		var isn = ($n.length ? true : false);

		if( $('#flux').val() !== ''){
			$('#ajax-message').hide().empty();
			$this.attr('disabled', 'disabled');
			$('html, body').scrollTo($rsslk, 'fast');
			$rsslk.html("<span class='ajax-loader'></span><span class=''>Génération en cours</span>");

			setTimeout(function(){
				$.ajax({
					type: 'POST',
					url: 'generate.php',
					data: $('#xml_form').serialize()+'&isAjax=true&t='+$('meta[name="csrf-token"]').attr('content'),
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
					statusCode: {
					    404: function() {
					     	show_error("La page cible est introuvable.");
					    },
					    500: function(){
					    	show_error("Erreur serveur sur la page cible.");
					    },
					    204: function(){
					    	show_error("Aucun retour serveur");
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

function show_error(msg){
	if(typeof(debugShow) !== 'undefined' && debugShow){
			$('.modal-background').remove();
			$('body').append('<div class="modal-background"><div class="modal-body"><h2 style="font-weight:bold;text-decoration:underline;font-size:120%;margin-bottom:12px;">Une erreur est survenue :</h2><pre>'+msg+'</pre></div></div>');
    		$('.modal-background')
    			.css({
					'position': 'fixed',
					'left': 0,
					'top': 0,
					'right': 0,
					'bottom': 0,
					'background': 'rgba(0, 0, 0, 0.75)',
					'display': 'none',
					'cursor':'pointer'
				})
				.fadeIn()
				.click(function(){
					$(this).fadeOut().find('.modal-body').slideUp();
				})
			.find('.modal-body')
				.css({
					'position': 'fixed',
				    'width': '350px',
				    'height': '200px',
				    'left': '50%',
				    'top': '50%',
				    'margin-left': '-195px',
				    'margin-top': '-170px',
				    'background': '#fff',
				    'display': 'none',
				    'padding': '15px',
				    'cursor': 'default'
				})
				.click(function(event){
					event.stopPropagation();
				})
				.slideDown();
	}
}