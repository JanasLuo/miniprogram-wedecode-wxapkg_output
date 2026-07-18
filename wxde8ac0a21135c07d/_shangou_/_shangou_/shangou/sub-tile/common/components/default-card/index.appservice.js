$gwx56_XC_187=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_187 || [];
function gz$gwx56_XC_187_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_187_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_187_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_187_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'panel'])
Z([3,'status-img'])
Z([3,'aspectFit'])
Z([[7],[3,'pic']])
Z([3,'btn-img'])
Z([3,'aspectFill'])
Z([3,'https://p1.meituan.net/travelcube/f7b18d2e50486dc59b26ed93b33f30dd3140.png'])
Z([[7],[3,'btnStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_187_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_187_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_187=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_187=true;
var x=['./shangou/sub-tile/common/components/default-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_187_1()
var cX5B=_n('view')
_rz(z,cX5B,'class',0,e,s,gg)
var hY5B=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(cX5B,hY5B)
var oZ5B=_mz(z,'image',['class',4,'mode',1,'src',2,'style',3],[],e,s,gg)
_(cX5B,oZ5B)
_(r,cX5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_187";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_187();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-tile/common/components/default-card/index.wxml'] = [$gwx56_XC_187, './shangou/sub-tile/common/components/default-card/index.wxml'];else __wxAppCode__['shangou/sub-tile/common/components/default-card/index.wxml'] = $gwx56_XC_187( './shangou/sub-tile/common/components/default-card/index.wxml' );
	;__wxRoute = "shangou/sub-tile/common/components/default-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-tile/common/components/default-card/index.js";define("shangou/sub-tile/common/components/default-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../app.js"));var e=require("../../../../utils/nav.js");Component({properties:{picMode:String,btnMode:String,clickMode:String,texts:{type:Array,value:[]},btnText:String},observers:{picMode:function(e){var t="";switch(e){case"left":t="https://p0.meituan.net/travelcube/135b9cb799ce495ba190680bd45e5bd012399.png";break;case"center":t="https://p1.meituan.net/travelcube/47221a35b8274547728fac65951b69fe14769.png";break;case"right":t="https://p0.meituan.net/travelcube/c1d90160479b0c3dc970ba80e1d6b23111875.png"}this.setData({pic:t})},btnMode:function(e){var t="",r="";switch(e){case"long":t="width: 520rpx; height: 90rpx;",r="height: 90rpx; line-height: 90rpx";break;case"short":t="width: 160rpx; height: 72rpx; border-radius: 10rpx",r="height: 72rpx; line-height: 72rpx"}this.setData({btnStyle:t,textStyle:r})}},data:{pic:"",btnStyle:"",textStyle:""},methods:{click:function(){var t=this.properties.clickMode;switch(t){case"list":this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityType:"friendAssistanceList"}}});break;case"home":(0,e.goMarketHomePage)();break;case"address":(0,e.goAddressSelect)();break;case"login":this.triggerEvent("message",{type:"goLogin"})}this.triggerEvent("btnClick",t)}}});
},{isPage:false,isComponent:true,currentFile:'shangou/sub-tile/common/components/default-card/index.js'});require("shangou/sub-tile/common/components/default-card/index.js");