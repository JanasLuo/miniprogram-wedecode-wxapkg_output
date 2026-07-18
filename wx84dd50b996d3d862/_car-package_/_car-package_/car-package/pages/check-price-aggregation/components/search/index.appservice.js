$gwx9_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_24 || [];
function gz$gwx9_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'status']],[1,'before']])
Z([[6],[[7],[3,'keyword']],[3,'length']])
Z([[2,'==='],[[7],[3,'status']],[1,'after']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_24=true;
var x=['./car-package/pages/check-price-aggregation/components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_24_1()
var t9G=_v()
_(r,t9G)
if(_oz(z,0,e,s,gg)){t9G.wxVkey=1
var bAH=_v()
_(t9G,bAH)
if(_oz(z,1,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
}
var e0G=_v()
_(r,e0G)
if(_oz(z,2,e,s,gg)){e0G.wxVkey=1
}
t9G.wxXCkey=1
e0G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/check-price-aggregation/components/search/index.wxml'] = [$gwx9_XC_24, './car-package/pages/check-price-aggregation/components/search/index.wxml'];else __wxAppCode__['car-package/pages/check-price-aggregation/components/search/index.wxml'] = $gwx9_XC_24( './car-package/pages/check-price-aggregation/components/search/index.wxml' );
	;__wxRoute = "car-package/pages/check-price-aggregation/components/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/check-price-aggregation/components/search/index.js";define("car-package/pages/check-price-aggregation/components/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../../utils/debounce")),t=a(require("../../../../../service/inputQueue"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{status:{type:String,value:"before"},keyword:{type:String,value:""},cityname:{type:String,value:""}},data:{},lifetimes:{attached:function(){this.inputQueue=new t.default},detached:function(){this.inputQueue=null}},methods:{selectCity:(0,e.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_check_price_aggregation_search_selectcity_click"),wx.navigateTo({url:"/view/city/index"})}),200),search:(0,e.default)((function(){this.data.keyword.replace(/(^\s*)|(\s*$)/g,"").length?(getApp().AH_STAT.Event.stat("evt","click","auto_check_price_aggregation_search_click"),wx.navigateTo({url:"/car-package/pages/check-price-aggregation/search-result/index?keyword=".concat(encodeURIComponent(this.data.keyword))})):wx.showToast({title:"搜索内容不能为空",icon:"none"})}),200),inputKeyWord:(0,e.default)((function(e){var t=this,a=e.detail.value;"after"!==this.data.status?this.setData({keyword:a}):this.inputQueue.enqueue(a,(function(e){console.log("inputValue",e),t.triggerEvent("search",e)}))}),200),clearTap:(0,e.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_check_price_aggregation_search_clear_click"),"after"!==this.data.status?this.setData({keyword:""}):this.triggerEvent("clear","")}),200)}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/check-price-aggregation/components/search/index.js'});require("car-package/pages/check-price-aggregation/components/search/index.js");