$gwx79_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_42 || [];
function gz$gwx79_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'mrn-view mrn-img-background-container '],[[7],[3,'className']]])
Z([3,'onError'])
Z([3,'onLoad'])
Z([3,'mrn-img-background-background'])
Z([3,'true'])
Z([[7],[3,'resizeMode']])
Z([[7],[3,'src']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_42=true;
var x=['./ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_42_1()
var eVN=_n('view')
_rz(z,eVN,'class',0,e,s,gg)
var bWN=_mz(z,'image',['binderror',1,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'webp',6],[],e,s,gg)
_(eVN,bWN)
var oXN=_n('slot')
_(eVN,oXN)
_(r,eVN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.wxml'] = [$gwx79_XC_42, './ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.wxml'] = $gwx79_XC_42( './ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.js";define("ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{source:{type:Object,optionalTypes:[Number,String],value:null},imageStyle:{type:Object,value:null},className:{type:String,value:""}},options:{styleIsolation:"shared"},data:{src:"",resizeMode:"aspectFill"},observers:{source:function(e){var t="";"string"==typeof e?t=e:e&&"string"==typeof e.uri?t=e.uri:e&&e.default&&(t=e.default.replace(/[\r\n]/g,"")),this.setData({src:t})},imageStyle:function(e){if(e&&e.resizeMode){var t=e.resizeMode;this.setData({resizeMode:{cover:"aspectFill",stretch:"scaleToFill",contain:"aspectFit",center:"aspectFill"}[t]||"aspectFill"})}}},methods:{onLoad:function(){this.data.onLoad&&this.data.onLoad()},onError:function(){this.data.onError&&this.data.onError()}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.js'});require("ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index.js");