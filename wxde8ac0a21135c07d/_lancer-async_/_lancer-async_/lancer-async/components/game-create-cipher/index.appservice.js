$gwx14_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_31 || [];
function gz$gwx14_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_31=true;
var x=['./lancer-async/components/game-create-cipher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/game-create-cipher/index.wxml'] = [$gwx14_XC_31, './lancer-async/components/game-create-cipher/index.wxml'];else __wxAppCode__['lancer-async/components/game-create-cipher/index.wxml'] = $gwx14_XC_31( './lancer-async/components/game-create-cipher/index.wxml' );
	;__wxRoute = "lancer-async/components/game-create-cipher/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/game-create-cipher/index.js";define("lancer-async/components/game-create-cipher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{isShow:{type:Boolean,value:!1},detail:{type:String,value:""},gameUrl:{type:String,value:""},gameAppid:{type:String,value:""},appCardTitle:{type:String,value:""},appCardImage:{type:String,value:""},lancer:{type:Object}},data:{cipher:""},ready:function(){this.data.gameUrl&&this.init()},methods:{init:function(){var e=this.data,a=e.gameUrl,r=e.appCardTitle,i=e.appCardImage,n=getCurrentPages(),o=n[n.length-1].options,p=this.formatUrlQuery(o),c="".concat(a).concat(p?"&"+p:"");console.log("🍉",p,"🍉",c);var d={biz:2,mtShareId:this.createMTShareId(4),title:r,image:i,url:c},s=this,l=this.data.lancer;this.requestCipher(d,(function(e){if(console.log("请求成功:::",e),e&&0===e.code&&e.data&&e.data.groupPw)l.event.emit("onCipherReady",{cipher:e.data.groupPw}),s.setData({cipher:e.data.groupPw});else{var a=e&&e.msg?e.msg:"请求出错";t.showToast({title:a,duration:2e3})}}))},requestCipher:function(e,a){t.request({url:"https://i.meituan.com/platform/g",method:"POST",data:e,header:{"content-type":"application/json"},success:function(t){t&&t.data&&"function"==typeof a&&a(t.data)}})},createMTShareId:function(t){for(var e=(new Date).getTime().toString(36),a="abcdefghijklmnopqrstuvwxyz0123456789",r=a.length,i=0;i<(t||4);i++)e+=a[Math.floor(Math.random()*r)];return e},formatUrlQuery:function(t){var e="";t&&(t.mgc_id||(t.mgc_id=this.data.gameAppid),e=Object.keys(t).map((function(e){return t[e]?e+"="+t[e]:""})).filter(Boolean).join("&"));return e}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/game-create-cipher/index.js'});require("lancer-async/components/game-create-cipher/index.js");