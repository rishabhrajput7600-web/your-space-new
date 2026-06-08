jQuery( document ).ready(function() {

    $(document).ready(function() {

        $('a.btn-gallery').on('click', function(event) {
            event.preventDefault();
            
            var gallery = $(this).attr('href');
        
            $(gallery).magnificPopup({
          delegate: 'a',
                type:'image',
                autoplay: true,
                gallery: {
                    enabled: true
                }
                
                
            }).magnificPopup('open');
        });


    
       
        
    });



    

    // start banner pupup cntent hide show popup

    $(document).ready(function() { 
        $('#popUpForm').fadeIn(1000); 
           
      });
      $( "#close" ).click(function() {
        $( "#popUpForm" ).css("display", "none");
      });

       // end banner pupup cntent hide show popup



// start load more js

        $(".content").slice(0, 5).show();
        $("#loadMore").on("click", function(e){
          e.preventDefault();
          $(".content:hidden").slice(0, 2).slideDown();
          if($(".content:hidden").length == 0) {
            $("#loadMore").text("No Content").addClass("noContent");
          }
        });
     
        // end load more js

        $(document).ready(function(){
            $(".contentone").slice(0, 3).show();
            $("#loadMore_two").on("click", function(e){
              e.preventDefault();
              $(".contentone:hidden").slice(0, 3).slideDown();
              if($(".content:hidden").length == 0) {
                $("#loadMore_two").text("No Content").addClass("noContent");
              }
            });
            
          })
        

//   start grid view tab js



//   end grid view tab js



//   start radio button tabing

$(document).ready(function(){
	
	$('ul.tabs li').click(function(){
		var tab_id = $(this).attr('data-tab');

		$('ul.tabs li').removeClass('current');
		$('.tab-content').removeClass('current');

		$(this).addClass('current');
		$("#"+tab_id).addClass('current');
	})

})

  //   end radio button tabing

  
  // start cntent show hide
    
  $('#show-more-content').hide();

$('#show-more').click(function(){
	$('#show-more-content').show(300);
	$('#show-less').show();
	$('#show-more').hide();
});

$('#show-less').click(function(){
	$('#show-more-content').hide(150);
	$('#show-more').show();
	$(this).hide();
});

// end cntent show hide
    




    //A word from within Slick Slider 

    jQuery(".risab_slider").slick({
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        autoplay: false,
        responsive: [
        {
        breakpoint: 992,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            dots: true,
            arrows: true
        }
        },

        {
        breakpoint: 768,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
            
        }
        },
        {
            breakpoint: 580,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                autoplay: false,
                dots: true,
                arrows: true
                
            }
            },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
        }
        }
        ]
        });
		
     // end A word from within Slick Slider 





    //A word from within Slick Slider 

    jQuery(".a-word").slick({
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        autoplay: false,
        responsive: [
        {
        breakpoint: 992,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            dots: true,
            arrows: true
        }
        },

        {
        breakpoint: 768,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
            
        }
        },
        {
            breakpoint: 580,
            settings: {
                slidesToShow: 1.5,
                slidesToScroll: 1,
                autoplay: false,
                dots: true,
                arrows: true
                
            }
            },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 1.5,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
        }
        }
        ]
        });
		
     // end A word from within Slick Slider 




     

    //  start similer roduct Slider 

    jQuery(".similer_properties").slick({
        dots: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: false,
        responsive: [
        {
        breakpoint: 992,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            dots: true,
            arrows: true
        }
        },
        {
        breakpoint: 768,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
            
        }
        },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
        }
        }
        ]
        });
		
     //  end similer roduct Slider 



     
    //Amenities_new from within Slick Slider 

    jQuery(".amenities_new").slick({
        dots: false,
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        autoplay: false,
        responsive: [
        {
        breakpoint: 992,
        settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: true,
            arrows: true
        }
        },
        {
        breakpoint: 768,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
            
        }
        },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
        }
        }
        ]
        });
		
     // end Amenities_new from within Slick Slider 


    


     //A word from within Slick Slider 

    jQuery(".shivalik").slick({
      dots: false,
      infinite: true,
      slidesToShow: 2.2,
      slidesToScroll: 1,
      centerMode: true,
      arrows: true,
      autoplay: false,
      responsive: [
      {
      breakpoint: 992,
      settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          dots: false,
          arrows: true
      }
      },
      {
      breakpoint: 768,
      settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: false,
          dots: true,
          arrows: true
          
      }
      },
      {
      breakpoint: 480,
      settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: false,
          dots: false,
          arrows: true
      }
      }
      ]
      });
  
   // end A word from within Slick Slider 




//  start popular slider

jQuery(".popular").slick({
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    responsive: [
    {
    breakpoint: 992,
    settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: true,
        arrows: true
    }
    },
    {
    breakpoint: 768,
    settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
        
    }
    },
    {
    breakpoint: 480,
    settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
    }
    }
    ]
    });
    
 //  end popular slider



 
//  start popular home slider

jQuery(".popular_home").slick({
    dots: false,
    infinite: true,
    slidesToShow: 3.2,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    adaptiveHeight: true,
    centerMode: false,
    responsive: [
    {
    breakpoint: 992,
    settings: {
        slidesToShow: 2.2,
        slidesToScroll: 1,
        dots: true,
        arrows: true
    }
    },
    {
    breakpoint: 768,
    settings: {
        slidesToShow: 1.2,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
        
    }
    },

    {
        breakpoint: 580,
        settings: {
            slidesToShow: 1.5,
            slidesToScroll: 1,
            autoplay: false,
            dots: true,
            arrows: true
            
        }
        },

    {
    breakpoint: 480,
    settings: {
        slidesToShow: 1.5,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
    }
    }
    ]
    });
    
 //  end popular home slider



 
//  start testimonial slider

jQuery(".testimonial_slider").slick({
  centerMode: true,
  centerPadding: '10px',
  dots: false,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  autoplay: false,
  responsive: [
  {
  breakpoint: 992,
  settings: {
      slidesToShow: 2,
      slidesToScroll: 1,
      dots: true,
      arrows: true
  }
  },
  {
  breakpoint: 768,
  settings: {
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: false,
      dots: true,
      arrows: true
      
  }
  },
  {
  breakpoint: 480,
  settings: {
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: false,
      dots: true,
      arrows: true
  }
  }
  ]
  });
  
//  end testimonial slider




 

//  start Institutions slider

jQuery(".Institutions").slick({
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    responsive: [
    {
    breakpoint: 992,
    settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: true,
        arrows: true
    }
    },
    {
    breakpoint: 768,
    settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
        
    }
    },
    {
    breakpoint: 480,
    settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        dots: true,
        arrows: true
    }
    }
    ]
    });
    
 //  end Institutions slider




 



        // start banner slider
         

    jQuery(".banner").slick({
        dots: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        responsive: [
        {
        breakpoint: 992,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false
        }
        },
        {
        breakpoint: 768,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true
        }
        },
        {
        breakpoint: 480,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true
        }
        }
        ]
        });
		


        // end banner slider



        // start banner search js
        
        $(window).scroll(function() {
            if ($(this).scrollTop() > 0) {
              $('.banner_search').fadeOut();
            } else {
              $('.banner_search').fadeIn();
            }
          });
  
          
          // end banner search js



        // start about slider
         

        jQuery(".about").slick({
            dots: true,
            infinite: true,
            slidesToShow: 4,
            slidesToScroll: 1,
            arrows: true,
            autoplay: true,
            responsive: [
            {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1,
                dots: true,
                arrows: true
            }
            },
            {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                autoplay: true
            }
            },
            {
            breakpoint: 480,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                autoplay: true
            }
            }
            ]
            });
            
    
    
            // end about slider
    
    

		/********************** Our Way Slick Slider for Mobile *********************/
		//A word from within Slick Slider 
		jQuery(".our-way-slider").slick({
			dots: false,
			infinite: true,
			slidesToShow: 1,
			slidesToScroll: 1,
			arrows: false,
			autoplay: true
            });
            
       


        /********************** Sticky Header *********************/

        window.onscroll = function() {myFunction()};
  
        var header = document.getElementById("myHeader");
        var sticky = header.offsetTop;
        
        function myFunction() {
            if (window.pageYOffset > sticky) {
            header.classList.add("sticky");
            } else {
            header.classList.remove("sticky");
            }
        }




    //  start bottom to top js


    var btn = $('#button');

$(window).scroll(function() {
  if ($(window).scrollTop() > 300) {
    btn.addClass('show');
  } else {
    btn.removeClass('show');
  }
});

btn.on('click', function(e) {
  e.preventDefault();
  $('html, body').animate({scrollTop:0}, '300');
});



//  end bottom to top js




    // start menu js

    $(document).ready(function() {
        $('#show-hidden-menu').click(function() {
          $('.hidden-menu').slideToggle("slow");
          // Alternative animation for example
          // slideToggle("fast");
        });
      });



      'use strict';

      document.querySelector('.toggle')
              .addEventListener('click', function() {
        this.classList.toggle('activate');
      });

    // end menu js





    });

    
