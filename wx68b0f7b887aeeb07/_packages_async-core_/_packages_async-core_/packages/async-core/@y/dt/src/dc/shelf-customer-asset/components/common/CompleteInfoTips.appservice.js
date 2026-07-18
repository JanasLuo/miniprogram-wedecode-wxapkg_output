$gwx61_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_95 || [];
function gz$gwx61_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'actions'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z([3,'_tic'])
Z([3,'#999'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_95=true;
var x=['./packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_95_1()
var oX3=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var lY3=_mz(z,'a',['bind:_init',3,'color',1,'name',2],[],e,s,gg)
_(oX3,lY3)
_(r,oX3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.wxml'] = [$gwx61_XC_95, './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.wxml'] = $gwx61_XC_95( './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.js";define("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FGzv",Object.assign({},require("../../../../../../../c.js").modules,require("~/v.js").modules,{FGzv:function(e,t,r){r.r(t);var i=r("w2Y9"),l=r.n(i),d=r("9ZMt"),a=r("rxfT"),s={props:{title:{default:"",type:String},cardStyle:String,bgType:String},methods:{handleClick(){var e=l.a.add("https://h5.youzan.com/wscuser/levelcenter/simplified-fill",{kdt_id:this.kdtId,levelType:a.h.Free,fromScene:"complete",title:"完善信息",jumpTo:"Home"});d.default.navigate({url:"pages/common/webview-page/index?src="+e})}},ud:!0};t.default=d.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.js'});require("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/CompleteInfoTips.js");