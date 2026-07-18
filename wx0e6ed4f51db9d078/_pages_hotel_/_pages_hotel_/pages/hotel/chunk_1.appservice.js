$gwx20_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_1 || [];
function gz$gwx20_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isQuickApp']]])
Z([1,false])
Z([3,'#fff'])
Z([3,'mp-navigation'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_1=true;
var x=['./pages/hotel/booking/thirdbook.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_1_1()
var l9S=_v()
_(r,l9S)
if(_oz(z,0,e,s,gg)){l9S.wxVkey=1
var a0S=_mz(z,'mp-navigation-bar',['back',1,'background',1,'id',2],[],e,s,gg)
_(l9S,a0S)
}
l9S.wxXCkey=1
l9S.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/booking/thirdbook.wxml'] = [$gwx20_XC_1, './pages/hotel/booking/thirdbook.wxml'];else __wxAppCode__['pages/hotel/booking/thirdbook.wxml'] = $gwx20_XC_1( './pages/hotel/booking/thirdbook.wxml' );
	;__wxRoute = "pages/hotel/booking/thirdbook";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/booking/thirdbook.js";define("pages/hotel/booking/thirdbook.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../cwx/cwx.js"),i=a(require("../common/utils/url.js")),t=a(require("../common/commonfunc"));(0,e.CPage)({data:{isQuickApp:t.default.isQuickApp()},onLoad:function(a){var t=i.default.paramString({disableplatformdiscount:a.disableplatformdiscount||0,hotelid:a.hotelid,roomid:a.roomid,paytype:(wx.j("3jo"),"2"===a.paytype?"0":a.paytype),subpaytype:a.subpaytype,outdate:a.outdate,indate:a.indate,shadowid:a.shadowid,ceckid:a.ceckid,rateid:a.rateid,rateadult:a.rateadult,checkavid:a.checkavid,rateplanid:a.rateplanid,passfromdetail:a.passfromdetail,eid:a.eid,fromscan:a.fromscan,price_decimal:a.price_decimal,appscan:a.appscan,third:1}),d="/pages/hotel/booking/index?".concat(t);e.cwx.redirectTo({url:d})},handleCustomBack:function(a){wx.j("43L"),this.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/hotel/booking/thirdbook.js'});require("pages/hotel/booking/thirdbook.js");