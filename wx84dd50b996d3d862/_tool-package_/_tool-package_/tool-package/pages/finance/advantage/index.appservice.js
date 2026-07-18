$gwx10_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_35 || [];
function gz$gwx10_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'1成首付'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'382'])
Z([[7],[3,'programmeInfo']])
Z([3,'toSelectCity'])
Z([3,'inquiryHideClick'])
Z([[7],[3,'buyCarCity']])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'linkid']])
Z([3,'14'])
Z([[7],[3,'popupShow']])
Z([[7],[3,'specInfo']])
Z([3,'留下手机号，商家第一时间为您报价'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_35=true;
var x=['./tool-package/pages/finance/advantage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_35_1()
var tCK=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,tCK)
var eDK=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,eDK)
var bEK=_mz(z,'finance-popup',['activityType',6,'advantage',1,'bind:city',2,'bind:close',3,'buyCity',4,'cityInfo',5,'linkid',6,'originType',7,'show',8,'specInfo',9,'subTitle',10],[],e,s,gg)
_(r,bEK)
var oFK=_n('app-privacy-setting')
_rz(z,oFK,'id',17,e,s,gg)
_(r,oFK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/advantage/index.wxml'] = [$gwx10_XC_35, './tool-package/pages/finance/advantage/index.wxml'];else __wxAppCode__['tool-package/pages/finance/advantage/index.wxml'] = $gwx10_XC_35( './tool-package/pages/finance/advantage/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/advantage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/advantage/index.js";define("tool-package/pages/finance/advantage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../../../service/location.js")),n=c(require("../../../../requests/request.js")),i=c(require("../../../../utils/debounce.js")),s=c(require("../../../../utils/util.js"));function c(e){return e&&e.__esModule?e:{default:e}}var o=getApp().AH_STAT;function d(e){var t=[];return e.replace(/<img [^>]*src=['"]([^'"]+)[^>]*>/g,(function(e,r){t.push(r)})),t}function u(e,t){var r=(e=e.toString()).indexOf(".");return e=-1!==r?e.substring(0,t+r+1):e.substring(0),parseFloat(e).toFixed(t)}Page({data:{networkAwait:!0,networkFailed:!1,popupShow:!1,linkid:"",objectId:0,providerId:0,itemId:0,current:0,cityInfo:{cityId:0,cityName:""},specInfo:{brandId:0,seriesId:0,specId:0},buyCarCity:{cityId:0,cityName:"",citys:[],pickCityList:[]},programmeInfo:"",installmentTop:[],advantageList:[],mDescription:"",descImageList:[],selectedCity:"",selectAdvantageInfo:""},onLoad:function(e){var a=this;o.Event.stat("evt","pv","auto_10%_down_payment_details_pv",{seriesid:parseInt(e.seriesId),specid:parseInt(e.specId),objectid:parseInt(e.providerId)}),this.setData({linkid:e.linkid,objectId:parseInt(e.objectid),providerId:parseInt(e.providerId),itemId:parseInt(e.itemId),current:parseInt(e.current),"specInfo.brandId":parseInt(e.brandId),"specInfo.seriesId":parseInt(e.seriesId),"specInfo.specId":parseInt(e.specId),"buyCarCity.cityId":parseInt(e.cityid),"buyCarCity.cityName":e.cityname,advantageList:[{providerId:parseInt(e.providerId)}]},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getBaseData();case 2:return e.next=4,a.getInquiryCitys();case 4:return e.next=6,a.getLocation();case 6:case"end":return e.stop()}}),e)}))))},onReady:function(){},onShow:function(){var t=this.data,r=t.buyCarCity,a=t.providerId,n=t.selectedCity,i=t.selectAdvantageInfo;n&&(r.cityId!==n.cityid&&this.setData({buyCarCity:e(e({},r),{},{cityId:n.cityid,cityName:n.cityname})}),this.data.selectedCity=""),i&&(this.setData({programmeInfo:e({providerId:a},i.data)}),this.data.selectAdvantageInfo="")},selectProduct:(0,i.default)((function(){var e=this.data,t=e.current,r=e.objectId,a=e.itemId,n=s.default.setQueryParam({objectid:r,itemId:a,current:t});wx.navigateTo({url:"/tool-package/pages/finance/advantage-select/index".concat(n)})}),300),inquiryShowClick:(0,i.default)((function(){this.setData({popupShow:!0})}),300),inquiryHideClick:(0,i.default)((function(){this.setData({popupShow:!1})}),300),toSelectCity:(0,i.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index?sendname=finance"})}),300),getBaseData:function(){var a=this;return r(t().mark((function r(){var i,s,c,o,p,l,I,y,f,m,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.data,s=i.itemId,c=i.current,o=i.providerId,t.prev=1,t.next=4,n.default.getFinanceZhizuApi({data:{onItemDescription:1,onInstallment:1,_appid:"mall",urltype:"get",itemId:s}});case 4:if(0!==(p=t.sent).returncode){t.next=12;break}l=p.result,I=l.shopName,y=l.shopLogo,f=l.installmentTop,m=l.itemDescription.mDescription,console.log("installmentTop",f),v=(f||[]).map((function(t){return e(e({},t),{},{downPaymentStr:0===t.downPayment?0:u(t.downPayment/1e4,2)})})),a.setData({programmeInfo:e({providerId:o},v[c]),shopName:I,shopLogo:y,mDescription:m||"",descImageList:d(m||""),networkAwait:!1}),t.next=13;break;case 12:throw p;case 13:t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),console.error("详情",t.t0);case 18:case"end":return t.stop()}}),r,null,[[1,15]])})))()},getInquiryCitys:function(){var e=this;return r(t().mark((function r(){var a,i,s,c,o,d,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.itemId,s=a.buyCarCity.cityId,t.prev=1,t.next=4,n.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"getSellStore",itemId:i,cityId:s}});case 4:if(0!==(c=t.sent).returncode){t.next=12;break}o=c.result.list,d=o.filter((function(e){return e.itemId===i}))[0],u=d.pickCityList,e.setData({"buyCarCity.pickCityList":u}),t.next=13;break;case 12:throw c;case 13:t.next=19;break;case 15:t.prev=15,t.t0=t.catch(1),console.log("获取基础信息【商品详情】",t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 19:case"end":return t.stop()}}),r,null,[[1,15]])})))()},getLocation:function(){var e=this;return r(t().mark((function r(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getArea();case 3:n=t.sent,e.setData({cityInfo:{provinceId:parseInt(n.provinceid),cityId:parseInt(n.cityid),cityName:n.cityname}}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),r,null,[[0,7]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/advantage/index.js'});require("tool-package/pages/finance/advantage/index.js");