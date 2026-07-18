$gwx9_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_41 || [];
function gz$gwx9_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'changeSwiper'])
Z([3,'pic-swiper'])
Z([[7],[3,'swiperCurrent']])
Z([[7],[3,'duration']])
Z([3,'linear'])
Z([[7],[3,'swiperList']])
Z([3,'imgId'])
Z([3,'clickImg'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_41=true;
var x=['./car-package/pages/moto-pic-detail/components/pic-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_41_1()
var f9M=_mz(z,'swiper',['bindchange',0,'class',1,'current',1,'duration',2,'easingFunction',3],[],e,s,gg)
var c0M=_v()
_(f9M,c0M)
var hAN=function(cCN,oBN,oDN,gg){
var aFN=_mz(z,'pic-swiper-image',['bind:clickimg',7,'item',1],[],cCN,oBN,gg)
_(oDN,aFN)
return oDN
}
c0M.wxXCkey=4
_2z(z,5,hAN,e,s,gg,c0M,'item','index','imgId')
_(r,f9M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/moto-pic-detail/components/pic-swiper/index.wxml'] = [$gwx9_XC_41, './car-package/pages/moto-pic-detail/components/pic-swiper/index.wxml'];else __wxAppCode__['car-package/pages/moto-pic-detail/components/pic-swiper/index.wxml'] = $gwx9_XC_41( './car-package/pages/moto-pic-detail/components/pic-swiper/index.wxml' );
	;__wxRoute = "car-package/pages/moto-pic-detail/components/pic-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/moto-pic-detail/components/pic-swiper/index.js";define("car-package/pages/moto-pic-detail/components/pic-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{current:{type:Number,value:0},list:{type:Array,value:[],observer:"picsChange"},currentImgTotal:{type:Number,value:0},classId:{type:Number}},data:{currentObj:"",duration:0,saveLayerShow:!1,swiperCurrent:0,swiperList:[]},methods:{currentChange:function(t,e){e&&console.error("发生错误，索引应只渲染一次");var r=this.data,n=r.current,i=r.list;this.setData({swiperCurrent:n<0||n>i.length-1?0:n})},picsChange:function(e,r){var n=this;if(e.length){var i=this.data,s=i.currentObj,a=i.current,u=i.list,c=i.classId;if(0===r.length)this.setData({currentObj:u[a],swiperCurrent:a<0||a>u.length-1?0:a,swiperList:u}),setTimeout((function(){n.triggerEvent("change",t(t({},n.data.currentObj),{},{type:"no-touch"}));var e=0;0===a&&(e=300,n.triggerEvent("last")),a===u.filter((function(t){return t.classId==c})).length-1&&setTimeout((function(){n.triggerEvent("next")}),e)}),100);else if(s){var g=JSON.stringify(s),h=u.map((function(t){return JSON.stringify(t)})).indexOf(g);this.setData({swiperList:u,swiperCurrent:h<0||h>u.length-1?0:h},(function(){setTimeout((function(){n.triggerEvent("change",t(t({},s),{},{type:"no-touch"}))}),500)}))}else console.log("error")}},changeSwiper:function(t){var e=this.data.list,r=t.detail,n=r.current;"touch"==r.source&&(this.setData({swiperCurrent:n,currentObj:e[n]}),this.triggerEvent("change",this.data.currentObj),0===n&&this.triggerEvent("last"),n+1===e.length&&this.triggerEvent("next"))},animationfinish:function(t){var e=this.data.list,r=t.detail.current;this.setData({currentObj:e[r]}),this.triggerEvent("change",this.data.currentObj),0===r&&this.triggerEvent("last"),r+1===e.length&&this.triggerEvent("next")},clickImg:function(){this.triggerEvent("clickimg")}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/moto-pic-detail/components/pic-swiper/index.js'});require("car-package/pages/moto-pic-detail/components/pic-swiper/index.js");