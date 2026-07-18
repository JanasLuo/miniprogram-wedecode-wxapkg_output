$gwx9_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_70 || [];
function gz$gwx9_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'floatBoxShow']],[[7],[3,'floatData']]],[[7],[3,'cjjPriceData']]])
Z([3,'floatClick'])
Z([3,'live-box'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'seriesInfo']],[3,'isNewEnergy']]],[[6],[[7],[3,'seriesInfo']],[3,'maxCutPrice']]])
Z([[7],[3,'cjjPriceData']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_70=true;
var x=['./car-package/pages/series/components/float-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_70_1()
var tIZ=_v()
_(r,tIZ)
if(_oz(z,0,e,s,gg)){tIZ.wxVkey=1
var eJZ=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var bKZ=_v()
_(eJZ,bKZ)
if(_oz(z,3,e,s,gg)){bKZ.wxVkey=1
}
var oLZ=_v()
_(eJZ,oLZ)
if(_oz(z,4,e,s,gg)){oLZ.wxVkey=1
}
bKZ.wxXCkey=1
oLZ.wxXCkey=1
_(tIZ,eJZ)
}
tIZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/series/components/float-inquiry/index.wxml'] = [$gwx9_XC_70, './car-package/pages/series/components/float-inquiry/index.wxml'];else __wxAppCode__['car-package/pages/series/components/float-inquiry/index.wxml'] = $gwx9_XC_70( './car-package/pages/series/components/float-inquiry/index.wxml' );
	;__wxRoute = "car-package/pages/series/components/float-inquiry/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/series/components/float-inquiry/index.js";define("car-package/pages/series/components/float-inquiry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=c(require("../../../../../utils/cache/cacheutil.js")),i=c(require("../../../../../requests/request.js")),s=c(require("../../../../../utils/debounce.js")),o=c(require("../../../../../utils/dayjs.js")),u=c(require("../../../../../service/getInquiryButtonText"));function c(e){return e&&e.__esModule?e:{default:e}}var l="4|127|1837|0|205981|305298";function d(){return f.apply(this,arguments)}function f(){return(f=r(t().mark((function e(){var r,a,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r="",a=[],e.prev=1,e.next=4,n.default.get(n.default.RecrodSeriesCjjFloat);case 4:i=e.sent,r=i.date,a=i.list,e.next=11;break;case 9:e.prev=9,e.t0=e.catch(1);case 11:return e.abrupt("return",{date:r,list:a});case 12:case"end":return e.stop()}}),e,null,[[1,9]])})))).apply(this,arguments)}function p(){return(p=r(t().mark((function r(a){var i,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=(0,o.default)().format("YYYY-MM-DD"),t.next=3,d();case 3:s=t.sent,u=[],s.date===i&&(u=s.list);try{n.default.put(n.default.RecrodSeriesCjjFloat,{date:i,list:[].concat(e(u),[a])},-1)}catch(e){console.error(e)}case 7:case"end":return t.stop()}}),r)})))).apply(this,arguments)}Component({properties:{seriesInfo:{type:Object},cityId:{type:Number,value:0,observer:function(e,t){t&&e!==t&&(this.setData({cjjPriceData:""}),this.getSeriesInquiryButtonText(),this.getFinalPrice())}}},data:{floatBoxShow:!1,floatData:null,cjjPriceData:"",buttonClickArgv:{},buttonWindowType:0,inquiryButtonText:"查成交价"},lifetimes:{attached:function(){this.getSeriesInquiryButtonText(),this.getFloatData(),this.getFinalPrice()}},pageLifetimes:{show:function(){if(this.__hideBack){if(this.__hideBack=!1,!this.data.floatData)return;this.getFloatData()}}},methods:{floatClick:(0,s.default)((function(){var e=this.data.seriesInfo.seriesId;this.__hideBack=!0,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",a(a({},this.data.buttonClickArgv),{},{windowType:this.data.buttonWindowType,linkid:l,seriesid:e})),getApp().inquiry({argv:this.data.buttonClickArgv,windowType:this.data.buttonWindowType,seriesid:e,linkid:l})}),300),closeClick:(0,s.default)((function(){!function(e){p.apply(this,arguments)}(this.data.seriesInfo.seriesId),this.setData({floatBoxShow:!1}),getApp().AH_STAT.Event.stat("evt","click","autowx_selection_series_window_cjj_close_click")}),300),getFloatData:function(){var e=this;return r(t().mark((function r(){var a,s,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.seriesInfo.seriesId,s=(0,o.default)().format("YYYY-MM-DD"),t.next=4,d();case 4:if(!(u=t.sent).date||u.date!==s){t.next=9;break}return t.abrupt("return");case 9:n.default.remove(n.default.RecrodSeriesCjjFloat);case 10:return t.prev=10,t.next=13,i.default.getBaseInfoBySeriesList({data:{serieslist:a}});case 13:if(!(c=t.sent).returncode&&0!==c.result.list.length){t.next=16;break}throw c;case 16:l=c.result.list[0],e.setData({floatData:l,floatBoxShow:!0}),t.next=23;break;case 20:t.prev=20,t.t0=t.catch(10),console.error(t.t0);case 23:case"end":return t.stop()}}),r,null,[[10,20]])})))()},getFinalPrice:function(){var e=this;return r(t().mark((function r(){var a,n,s,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.seriesInfo.seriesId,n=e.data.cityId,t.prev=2,t.next=5,i.default.getClubSeriesInfo({data:{seriesId:a,cityId:n,bbsId:a}});case 5:if(!(s=t.sent).returncode&&s.result.dealerInfo){t.next=8;break}throw s;case 8:o=s.result.dealerInfo,u=o.lastMonthDealPriceFormat.replace("万起",""),e.setData({cjjPriceData:u}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(2),console.log(t.t0);case 16:case"end":return t.stop()}}),r,null,[[2,13]])})))()},getSeriesInquiryButtonText:function(){var e=this;return r(t().mark((function r(){var n,i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.cityId,i=e.data.seriesInfo.seriesId,t.next=4,(0,u.default)({areaid:25,cityid:n,seriesid:i},{windowType:2,mainText:"查成交价"});case 4:s=t.sent,e.data.buttonClickArgv=s.argv||{},e.data.buttonWindowType=s.windowType||e.data.buttonWindowType,e.setData({inquiryButtonText:s.mainText}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",a(a({},e.data.buttonClickArgv),{},{windowType:e.data.buttonWindowType,seriesid:i,linkid:l}));case 9:case"end":return t.stop()}}),r)})))()}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/series/components/float-inquiry/index.js'});require("car-package/pages/series/components/float-inquiry/index.js");