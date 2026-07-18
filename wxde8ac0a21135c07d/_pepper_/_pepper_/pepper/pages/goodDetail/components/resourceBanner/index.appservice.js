$gwx46_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_82 || [];
function gz$gwx46_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_82=true;
var x=['./pepper/pages/goodDetail/components/resourceBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_82_1()
var c8NB=_v()
_(r,c8NB)
if(_oz(z,0,e,s,gg)){c8NB.wxVkey=1
}
c8NB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/resourceBanner/index.wxml'] = [$gwx46_XC_82, './pepper/pages/goodDetail/components/resourceBanner/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/resourceBanner/index.wxml'] = $gwx46_XC_82( './pepper/pages/goodDetail/components/resourceBanner/index.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/components/resourceBanner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/components/resourceBanner/index.js";define("pepper/pages/goodDetail/components/resourceBanner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../../../services/resourceNiche")),n=require("../../../../common/businessConfig/index"),a=e(require("../../../../services/statistics/lx/index")),s=require("../../../../services/statistics/lx/good"),o=require("../../../../utils/pepperGetApp"),u=require("../../../../utils/utils");Component({properties:{locationType:{type:Number,value:4}},data:{item:null},attached:function(){this.getResourceBanner()},methods:{getResourceBanner:function(){var e=this;return r(t().mark((function r(){var n,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getUserPopupStrategyList(7,e.properties.locationType);case 3:(n=t.sent)&&n.length>0?(a=n[0],e.setData({item:a},(function(){e.triggerEvent("onFinish")}))):e.triggerEvent("onFinish"),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),e.triggerEvent("onFinish");case 10:case"end":return t.stop()}}),r,null,[[0,7]])})))()},reportMV:function(e){var t=e.activityId,r=e.popupId;a.default.commonReport(s.LxGoodIds.advertisingSpaceMV,{isShareUserId:!0,data:{activity_id:t,strategy_id:r}})},goActivityPage:function(e){var i=this;return r(t().mark((function r(){var c,p,d,l,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c=e.currentTarget.dataset.item){t.next=3;break}return t.abrupt("return");case 3:return p=c.activityUrl,d=c.activityId,l=c.popupId,v=c.activityNeedLogin,t.next=6,(0,u.navigateTo)((0,o.getPepperApp)(),p,{needLogin:v,internalFrom:n.INTERNAL_FROM_NAMES.goodDetail});case 6:a.default.commonReport(s.LxGoodIds.advertisingSpaceMC,{isShareUserId:!0,data:{activity_id:d,index:i.data.current,strategy_id:l}});case 7:case"end":return t.stop()}}),r)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/components/resourceBanner/index.js'});require("pepper/pages/goodDetail/components/resourceBanner/index.js");