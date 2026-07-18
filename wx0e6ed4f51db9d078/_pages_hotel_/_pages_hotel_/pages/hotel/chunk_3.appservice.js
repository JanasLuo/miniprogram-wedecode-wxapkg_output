$gwx20_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_23 || [];
function gz$gwx20_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isQuickApp']]])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'unionVip']],[3,'moduleSwitch']],[[7],[3,'visible']]],[1,'linear-gradient(90deg, rgb(93, 93, 93) 0%, rgb(98, 98, 98) 27.51%, rgb(51, 51, 51) 100%)'],[1,'#fff']])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'unionVip']],[3,'moduleSwitch']],[[7],[3,'visible']]],[1,'#fff'],[1,'#111111']])
Z([3,'mp-navigation'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_23=true;
var x=['./pages/hotel/cinvoice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_23_1()
var oX2=_v()
_(r,oX2)
if(_oz(z,0,e,s,gg)){oX2.wxVkey=1
var xY2=_mz(z,'mp-navigation-bar',['background',1,'color',1,'id',2],[],e,s,gg)
_(oX2,xY2)
}
oX2.wxXCkey=1
oX2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/cinvoice/index.wxml'] = [$gwx20_XC_23, './pages/hotel/cinvoice/index.wxml'];else __wxAppCode__['pages/hotel/cinvoice/index.wxml'] = $gwx20_XC_23( './pages/hotel/cinvoice/index.wxml' );
	;__wxRoute = "pages/hotel/cinvoice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/cinvoice/index.js";define("pages/hotel/cinvoice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,c=require("../../../cwx/cwx.js"),i=e(require("../common/utils/url.js")),t=e(require("../common/commonfunc.js"));(0,c.CPage)({pageId:"10650005463",data:{isQuickApp:t.default.isQuickApp()},onLoad:function(e){var t=i.default.paramString({code:e.code||"",hotelid:e.hotelid||"",hotel:e.hotel||"",channelCode:e.channelCode||""});try{this.ubtDevTrace&&this.ubtDevTrace("d_HTL_WX_cinvoice_source",e)}catch(e){}this.cinvoiceLoad(e.hotelid);var o="/pages/hotelplanning/cinvoice/index?".concat(t);c.cwx.redirectTo({url:o})},cinvoiceLoad:function(e){wx.j("nvA");try{this.ubtTrace&&this.ubtTrace("htl_invoice_qrcode_basic",{masterhotelid:e,scanchannel:"微信小程序",source:"hotel"})}catch(e){}}});
},{isPage:true,isComponent:true,currentFile:'pages/hotel/cinvoice/index.js'});require("pages/hotel/cinvoice/index.js");