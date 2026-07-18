$gwx_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_80 || [];
function gz$gwx_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'l-class water-flow-container'])
Z([a,[3,'width: '],[[7],[3,'waterWidth']],[3,';']])
Z([[7],[3,'leftData']])
Z([3,'index'])
Z([3,'showClick'])
Z([[7],[3,'item']])
Z([[7],[3,'rightData']])
Z(z[3])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_80=true;
var x=['./component/water-flow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_80_1()
var oZS=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var x1S=_v()
_(oZS,x1S)
var o2S=function(c4S,f3S,h5S,gg){
var c7S=_mz(z,'l-water-flow-item',['bind:show',4,'data',1],[],c4S,f3S,gg)
_(h5S,c7S)
return h5S
}
x1S.wxXCkey=4
_2z(z,2,o2S,e,s,gg,x1S,'item','index','index')
var o8S=_v()
_(oZS,o8S)
var l9S=function(tAT,a0S,eBT,gg){
var oDT=_mz(z,'l-water-flow-item',['bind:show',8,'data',1],[],tAT,a0S,gg)
_(eBT,oDT)
return eBT
}
o8S.wxXCkey=4
_2z(z,6,l9S,e,s,gg,o8S,'item','index','index')
_(r,oZS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/water-flow/index.wxml'] = [$gwx_XC_80, './component/water-flow/index.wxml'];else __wxAppCode__['component/water-flow/index.wxml'] = $gwx_XC_80( './component/water-flow/index.wxml' );
	;__wxRoute = "component/water-flow/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/water-flow/index.js";define("component/water-flow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{waterWidth:{type:String,value:"690rpx;"},columnWdith:{type:String,value:"334rpx;"},waterName:{type:String,value:"renderWaterFlow"}},data:{data:[],leftData:[],rightData:[]},attached:function(){this._init()},pageLifetimes:{show:function(){this._init()}},methods:{showClick:function(t){this.triggerEvent("show",t.detail)},_init:function(){var t=this;wx.lin=wx.lin||{},wx.lin[this.data.waterName]=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=arguments.length>2?arguments[2]:void 0;if("[object Array]"!==Object.prototype.toString.call(e))return console.error("[data]参数类型错误，渲染失败"),!1;t.setData({data:e}),a?t.setData({leftData:[],rightData:[]},(function(){t._select(e,a).then((function(){i&&i()}))})):t._select(e,a).then((function(){i&&i()}))}},_select:function(t,e){var a=this,i=wx.createSelectorQuery().in(this);return this.columnNodes=i.selectAll("#left, #right"),new Promise((function(i){a._render(t,0,e,(function(){i()}))}))},_render:function(t,e,a,i){var n=this;(t.length>e||a)&&0!==this.data.data.length?this.columnNodes.boundingClientRect().exec((function(r){if(r)try{var h=r[0];n.data.leftHeight=h[0].height,n.data.rightHeight=h[1].height,n.data.leftHeight<=n.data.rightHeight||a?n.data.leftData.push(t[e]):n.data.rightData.push(t[e]),n.setData({leftData:n.data.leftData,rightData:n.data.rightData},(function(){n._render(t,++e,!1,i)}))}catch(t){}})):i&&i()}}});
},{isPage:false,isComponent:true,currentFile:'component/water-flow/index.js'});require("component/water-flow/index.js");