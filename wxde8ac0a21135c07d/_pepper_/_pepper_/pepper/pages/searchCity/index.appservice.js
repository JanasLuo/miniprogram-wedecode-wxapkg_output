$gwx46_XC_139=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_139 || [];
function gz$gwx46_XC_139_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_139_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_139_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_139_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cityData']])
Z([3,'cityPick'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_139_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_139_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_139=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_139=true;
var x=['./pepper/pages/searchCity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_139_1()
var a2RC=_v()
_(r,a2RC)
if(_oz(z,0,e,s,gg)){a2RC.wxVkey=1
var t3RC=_mz(z,'mt-weapp-citypick',['bind:cityPick',1,'config',1],[],e,s,gg)
_(a2RC,t3RC)
}
var e4RC=_n('weapp-comp-privacy')
_(r,e4RC)
a2RC.wxXCkey=1
a2RC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_139";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_139();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/searchCity/index.wxml'] = [$gwx46_XC_139, './pepper/pages/searchCity/index.wxml'];else __wxAppCode__['pepper/pages/searchCity/index.wxml'] = $gwx46_XC_139( './pepper/pages/searchCity/index.wxml' );
	;__wxRoute = "pepper/pages/searchCity/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/searchCity/index.js";define("pepper/pages/searchCity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/slicedToArray"),a=t(require("../../services/index")),u=require("../../utils/utils"),o=e(require("../../utils/event")),l=require("../../utils/pepperGetApp"),s=require("../../router/index"),c=require("../../utils/path"),d=t(require("../../config/index")),p=require("../../services/statistics/lx/index"),y=(require("../../router/const"),require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0})),f=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,g=null;(0,p.MetricsPageWrapper)({data:{cityData:null},parsedQuery:{},onLoad:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=(g=null!=g?g:(0,l.getPepperApp)()).globalData.selectCity,r=i||{},o=r.id;this.parsedQuery=t,o=parseInt("".concat(t.currentCityId))||o,"registerCity"===t.cityType&&(y.setNavigationBarTitle({title:"选择注册城市"}),"1"!==t.showRegisterToast||-1!==t.currentCityId&&"-1"!==t.currentCityId||(0,u.showToast)("请选择注册城市")),t.cityType=t.cityType||"openCity";var s=t.scene;this.parsedQuery=t,o=parseInt("".concat(t.currentCityId),10)||o;var c=null;switch(t.cityType){case"groupCity":c=a.default.getEnterpriseGroupCityList(!!s,{scene:s}).then((function(e){return(null==e?void 0:e.pageCityList)||[]}));break;case"registerCity":c=a.default.getRegisterCityList();break;case"openCity":default:c=a.default.getOpenCityList()}Promise.all([c,g.getLocationCity({isGetNew:!0,isOriginCityId:!1})]).then((function(i){var r=n(i,2),a=r[0],l=r[1],s=a.length?a:"groupCity"===t.cityType?[]:(0,u.getDefaultCity)(),c=null;if(o&&(c=s.find((function(e){return e.id===+o}))),l&&0!==(null==l?void 0:l.originCityID))s.find((function(e){return e.id===(null==l?void 0:l.id)}))||(s.find((function(e){return e.id===(null==l?void 0:l.originCityID)}))?(l.id=l.originCityID,l.name=l.city):l=null);else if(0===(null==l?void 0:l.originCityID)){s.find((function(e){return e.id===(null==l?void 0:l.id)}))||(l=null)}e.setData({cityData:{isShowSearch:!0,isShowCurrent:!0,currentLabel:"当前城市",currentCity:c,isShowRecent:!t.isHideRecent,recentStorage:"pepper-recent-City".concat(d.default.CLIENT_TYPE||""),isShowHot:!1,hotCityList:[],totalCityList:s,localCity:l,noLocalIcon:!1,needForeign:!1,foreignRecentStorage:"",showWholeCountry:!!t.showWholeCountry}})})).catch((function(e){console.log("[city config err]",e)}))},onUnload:function(){(0,c.callMpRouterResolve)(this,null)},cityPick:function(e){var t=this;return r(i().mark((function r(){var n,a,u,l,c;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=null===(n=t.parsedQuery)||void 0===n?void 0:n.noEmitEvent,u=e.detail||{},l=u.id,c=null,l&&(c=t.data.cityData.totalCityList.find((function(e){return e.id==l}))),c){i.next=6;break}return i.abrupt("return");case 6:a?s.mpRouter.navigateBack(t,{params:c}):(e.detail.isDefault=!1,e.detail.isUserChoose=!0,g.globalData.selectCity=c,g.getLocationCity(),o.default.emit(o.EventNames.cityChange,c),y.navigateBack());case 7:case"end":return i.stop()}}),r)})))()}},f);
},{isPage:true,isComponent:true,currentFile:'pepper/pages/searchCity/index.js'});require("pepper/pages/searchCity/index.js");