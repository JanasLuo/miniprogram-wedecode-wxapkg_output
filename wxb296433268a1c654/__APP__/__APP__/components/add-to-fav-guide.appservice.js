$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'a']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/add-to-fav-guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/add-to-fav-guide.wxml'] = [$gwx_XC_0, './components/add-to-fav-guide.wxml'];else __wxAppCode__['components/add-to-fav-guide.wxml'] = $gwx_XC_0( './components/add-to-fav-guide.wxml' );
	;__wxRoute = "components/add-to-fav-guide";__wxRouteBegin = true;__wxAppCurrentFile__="components/add-to-fav-guide.js";define("components/add-to-fav-guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/regeneratorRuntime"),r=require("../@babel/runtime/helpers/asyncToGenerator"),s=require("../B26897A0C2DFB9CFD40EFFA786590F17.js"),t=require("../ADA2E216C2DFB9CFCBC48A113C490F17.js"),u=require("../9A098844C2DFB9CFFC6FE043310A0F17.js"),n=require("../DDC63625C2DFB9CFBBA05E2255EA0F17.js"),o=require("../C457D354C2DFB9CFA231BB53C0CC0F17.js");require("../412F3B93C2DFB9CF2749539447BC0F17.js"),require("../9FA92405C2DFB9CFF9CF4C026F8C0F17.js"),require("../292E0573C2DFB9CF4F486D742F6B0F17.js"),require("../A5816B01C2DFB9CFC3E70306A14B0F17.js"),require("../C80C5347C2DFB9CFAE6A3B40B4CA0F17.js"),require("../7B27A596C2DFB9CF1D41CD91088A0F17.js"),require("../15E78140C2DFB9CF7381E94786D90F17.js"),require("../6F5D0DF5C2DFB9CF093B65F2C0AC0F17.js"),require("../4645BC91C2DFB9CF2023D496B68B0F17.js"),require("../A98E02C4C2DFB9CFCFE86AC3BF1A0F17.js"),require("../B13AFDA7C2DFB9CFD75C95A031F90F17.js"),require("../E9D25454C2DFB9CF8FB43C53805B0F17.js"),require("../2E10DE91C2DFB9CF4876B696959B0F17.js"),require("../03C528E4C2DFB9CF65A340E38DAC0F17.js");var i=s.defineComponent({__name:"add-to-fav-guide",setup:function(i){s.useCssVars((function(e){return{"08bac5b0":s.unref(m)}}));var a=n.useGlobalStore(),c=s.storeToRefs(a),f=c.showAddToFavGuide,d=c.addToFavGuideLastShowTime,l=s.ref(),m=s.computed((function(){return"".concat(s.index.getSystemInfoSync().statusBarHeight,"PX")})),q=function(){f.value=!1};return s.onMounted((function(){r(e().mark((function r(){var s,t;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.checkIsAddToFav();case 2:if(e.sent){e.next=5;break}s=(new Date).getTime(),(!(t=d.value)||s-t>12096e5)&&(l.value=setTimeout((function(){f.value=!0,d.value=Date.now()}),6e4));case 5:case"end":return e.stop()}}),r)})))()})),s.onUnmounted((function(){clearTimeout(l.value)})),function(e,r){return s.e({a:s.unref(f)},s.unref(f)?{b:s.unref(u.Image).addToFavoritesGuide,c:s.o(q),d:t._imports_0$2,e:s.o((function(){})),f:s.o(q),g:s.s(e.__cssVars())}:{})}}}),a=s._export_sfc(i,[["__scopeId","data-v-7bafa7c4"]]);wx.createComponent(a);
},{isPage:false,isComponent:true,currentFile:'components/add-to-fav-guide.js'});require("components/add-to-fav-guide.js");