$gwx12_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_8 || [];
function gz$gwx12_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popDealersItem'])
Z([a,[3,'outlets__item '],[[2,'?:'],[[2,'==='],[[7],[3,'pageName']],[1,'pop']],[1,'pop__item'],[1,'']]])
Z([[6],[[6],[[7],[3,'item']],[3,'dealerInfoBaseOut']],[3,'address']])
Z([[2,'==='],[[7],[3,'pageName']],[1,'list']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_8=true;
var x=['./factory-package/components/outlets-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_8_1()
var e8B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,2,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,3,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/outlets-card/index.wxml'] = [$gwx12_XC_8, './factory-package/components/outlets-card/index.wxml'];else __wxAppCode__['factory-package/components/outlets-card/index.wxml'] = $gwx12_XC_8( './factory-package/components/outlets-card/index.wxml' );
	;__wxRoute = "factory-package/components/outlets-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/outlets-card/index.js";define("factory-package/components/outlets-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{item:{type:Object,value:{}},pageName:{type:String,value:"list"}},data:{},methods:{popDealersItem:(0,t.default)((function(){var e=this.data,t=e.item;"list"!==e.pageName&&this.triggerEvent("dealer",t)}),300),phoneCallTap:(0,t.default)((function(e){if(getApp().AH_STAT.Event.stat("evt","click","auto_factory_servicenet_call_click"),getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var t=e.currentTarget.dataset.item;wx.makePhoneCall({phoneNumber:t.dealerInfoBaseOut.appSellPhone})}})),yysjTap:(0,t.default)((function(e){"list"===this.data.pageName&&this.triggerEvent("inquiry")}),300)}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/outlets-card/index.js'});require("factory-package/components/outlets-card/index.js");