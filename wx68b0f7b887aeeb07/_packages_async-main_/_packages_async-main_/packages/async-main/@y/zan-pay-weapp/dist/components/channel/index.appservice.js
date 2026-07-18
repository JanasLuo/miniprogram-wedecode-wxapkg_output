$gwx58_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_46 || [];
function gz$gwx58_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'channel '],[[2,'?:'],[[6],[[7],[3,'channel']],[3,'available']],[1,''],[1,'disabled']]])
Z([[7],[3,'channel']])
Z([[7],[3,'iconStyle']])
Z([[2,'&&'],[[7],[3,'sb']],[[6],[[7],[3,'channel']],[3,'balanceDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_46=true;
var x=['./packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_46_1()
var e6K=_n('view')
_rz(z,e6K,'class',0,e,s,gg)
var o8K=_mz(z,'a',['channel',1,'customStyle',1],[],e,s,gg)
_(e6K,o8K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,3,e,s,gg)){b7K.wxVkey=1
}
b7K.wxXCkey=1
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.wxml'] = [$gwx58_XC_46, './packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.wxml'];else __wxAppCode__['packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.wxml'] = $gwx58_XC_46( './packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.wxml' );
	;__wxRoute = "packages/async-main/@y/zan-pay-weapp/dist/components/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.js";define("packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UmFa",Object.assign({},require("../../../../../c.js").modules,{UmFa:function(a,e,n){n.r(e);var r=n("6ZX2");Object(r.a)({props:{sb:Boolean,channel:Object,i:Object},computed:{displayName:function(){var a=this.data,e=a.channel,n=a.i;return e.payChannelName+(n?"（"+n.num+"期）":"")},iconStyle:function(){return"margin-right: 8px; "+(this.data.channel.available?"":"opacity: 0.5")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.js'});require("packages/async-main/@y/zan-pay-weapp/dist/components/channel/index.js");