$gwx64_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_15 || [];
function gz$gwx64_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cover'])
Z([[6],[[7],[3,'slideImages']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'autoplay']],[[7],[3,'autoPlay']]])
Z([3,'onSwiperChange'])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'circular']],[[7],[3,'circular']]])
Z([3,'mod_slider'])
Z([[6],[[7],[3,'swiperData']],[3,'duration']])
Z([[6],[[7],[3,'swiperData']],[3,'indicatorActiveColor']])
Z([[6],[[7],[3,'swiperData']],[3,'indicatorColor']])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'indicatorDots']],[[2,'>'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'swiperData']],[3,'interval']])
Z([3,'index'])
Z([[7],[3,'slideImages']])
Z(z[11])
Z([3,'touchmove'])
Z([3,'touchend'])
Z([3,'touchstart'])
Z([a,[[2,'?:'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showSrc']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'showSrc']],[[7],[3,'defaultImg']]]],[1,'default_cover'],[1,'']],[3,' swiper-item']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'itemData']])
Z([[2,'!=='],[[2,'-'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]],[[7],[3,'index']]])
Z([[2,'!'],[[7],[3,'isTouchend']]])
Z([[7],[3,'defaultImg']])
Z([[2,'&&'],[[7],[3,'isShowFloating']],[[2,'=='],[[7],[3,'current']],[[2,'-'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]]])
Z([3,'floatingClick'])
Z([3,'floating'])
Z([[7],[3,'floating']])
Z([[7],[3,'mainImagePreload']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_15=true;
var x=['./pages/mini_video/components/swiper-image/swiper-image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_15_1()
var cNG=_n('view')
_rz(z,cNG,'class',0,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,1,e,s,gg)){hOG.wxVkey=1
var oRG=_mz(z,'swiper',['autoplay',2,'bindchange',1,'circular',2,'class',3,'duration',4,'indicatorActiveColor',5,'indicatorColor',6,'indicatorDots',7,'interval',8],[],e,s,gg)
var lSG=_v()
_(oRG,lSG)
var aTG=function(eVG,tUG,bWG,gg){
var xYG=_mz(z,'swiper-item',['bind:touchmove',14,'bindtouchend',1,'bindtouchstart',2,'class',3,'data-index',4,'data-item',5],[],eVG,tUG,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,20,eVG,tUG,gg)){oZG.wxVkey=1
}
else{oZG.wxVkey=2
var f1G=_v()
_(oZG,f1G)
if(_oz(z,21,eVG,tUG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
}
oZG.wxXCkey=1
_(bWG,xYG)
return bWG
}
lSG.wxXCkey=2
_2z(z,12,aTG,e,s,gg,lSG,'item','index','index')
_(hOG,oRG)
}
else if(_oz(z,22,e,s,gg)){hOG.wxVkey=2
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,23,e,s,gg)){oPG.wxVkey=1
var c2G=_mz(z,'floating',['bindtap',24,'class',1,'floating',2],[],e,s,gg)
_(oPG,c2G)
}
var cQG=_v()
_(cNG,cQG)
if(_oz(z,27,e,s,gg)){cQG.wxVkey=1
}
hOG.wxXCkey=1
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/swiper-image/swiper-image.wxml'] = [$gwx64_XC_15, './pages/mini_video/components/swiper-image/swiper-image.wxml'];else __wxAppCode__['pages/mini_video/components/swiper-image/swiper-image.wxml'] = $gwx64_XC_15( './pages/mini_video/components/swiper-image/swiper-image.wxml' );
	;__wxRoute = "pages/mini_video/components/swiper-image/swiper-image";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/swiper-image/swiper-image.js";define("pages/mini_video/components/swiper-image/swiper-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=require("../../../../bases/component.js"),i=require("../../../../common/utils"),a=require("../../common/js/util/util");new e.JDComponent({options:{pureDataPattern:/^_/},properties:{wareImages:Array,itemData:Object,itemIndex:String,swiperData:Object,isActiveSwiper:Boolean},observers:{wareImages:function(t){if(t&&t.length){var e=t.map(function(t){return{showSrc:t.big||""}});this.setData({slideImages:e}),this._initFoucsSlide()}}},data:{videoToastShow:!1,videoToastText:"",defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",_firstPlay:!0,_videolastTime:0,_videoSwipering:!1,slideImages:[],slideHeight:0,slideIdx:0,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},mainImagePreload:"",hasMainVideo:!1,offVideo:!1,isShowFloating:!0,hasTouchmove:!1,floating:{},autoPlay:!0,circular:!0,isTouchend:!1,current:0,scrollLeft:0},methods:{_initFoucsSlide:function(){var t=this.data.wareImages;t.length&&this.setData({mainImagePreload:t[0].big});var e=void 0,i=void 0;this.properties.itemData&&this.properties.itemData.domain&&this.properties.itemData.domain.data&&(e=this.properties.itemData.domain.data.priceLabel,i=this.properties.itemData.domain.data.priceInfo),this.setData({slideHeight:(0,a.getClientInfo)().windowWidth,"floating.imgUrl":t[0].big,"floating.priceLabel":e,"floating.priceInfo":i})},onSwiperChange:function(t){this.setData({current:t.detail.current}),this.data.hasTouchmove&&this.triggerEvent("onSwiperChange",{e:t,item:this.properties.itemData,index:this.properties.itemIndex})},onImagePreload:function(){this._handleImagePreload()},onImagePreloadError:function(t){this._handleImagePreload(!0)},_handleImagePreload:function(t){var e=this.data.wareImages,i=void 0===e?[]:e;console.log(i,"wareImageswareImages"),this.setData({mainImagePreload:""}),t&&i.splice(0,1);var a=i.map(function(t){return{showSrc:t.big||""}});this.setData({slideImages:a})},swiperImageError:function(e){var i=e.target.dataset.index;this.setData(t({},"slideImages["+i+"].showSrc",this.data.defaultImg))},touchstart:function(t){var e=t.touches[0];this.clientStartX=e.clientX,this.clientStartY=e.clientY},touchendtrigger:(0,i.throttle)(function(t){var e=t.index,i=t.item;this.triggerEvent("istouchend",{index:e,item:i})},500),touchend:function(t){var e=this;if(this.isTouchToleft&&this.data.slideImages.length-1==this.data.current){this.setData({isTouchend:!0}),setTimeout(function(){e.setData({isTouchend:!1,scrollLeft:0})},300);var i=t.currentTarget.dataset,a=i.index,s=i.item;this.data.isGoToDetail||(this.data.isGoToDetail=!0,this.touchendtrigger({index:a,item:s}))}},touchmove:function(t){var e=t.touches[0],i=e.clientX-this.clientStartX,a=e.clientY-this.clientStartY;if(Math.abs(i)>Math.abs(a)){if(this.isTouchToleft=i<0,this.data.hasTouchmove)return;this.setData({hasTouchmove:!0,isShowFloating:!1,autoPlay:!1,circular:!1})}else this.isTouchToleft=!1},floatingClick:(0,i.throttle)(function(){this.triggerEvent("floatingClick",{item:this.properties.itemData,index:this.properties.itemIndex})},500)},ready:function(){},pageLifetimes:{hide:function(){this.setData({scrollLeft:0,isTouchend:!1})},show:function(){this.data.isGoToDetail=!1}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/swiper-image/swiper-image.js'});require("pages/mini_video/components/swiper-image/swiper-image.js");