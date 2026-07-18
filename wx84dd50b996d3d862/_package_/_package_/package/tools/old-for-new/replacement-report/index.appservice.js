$gwx5_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_40 || [];
function gz$gwx5_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'#000000'])
Z(z[1])
Z([3,'black'])
Z([3,'我要换车'])
Z([3,'report-carton'])
Z([[7],[3,'oldCarPrice']])
Z([[7],[3,'newCarPrice']])
Z([[7],[3,'priceDifference']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_40=true;
var x=['./package/tools/old-for-new/replacement-report/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_40_1()
var eDK=_n('view')
_rz(z,eDK,'class',0,e,s,gg)
var bEK=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(eDK,bEK)
var oFK=_n('view')
_rz(z,oFK,'class',7,e,s,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,8,e,s,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,9,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(oFK,fIK)
if(_oz(z,10,e,s,gg)){fIK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
fIK.wxXCkey=1
_(eDK,oFK)
_(r,eDK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/old-for-new/replacement-report/index.wxml'] = [$gwx5_XC_40, './package/tools/old-for-new/replacement-report/index.wxml'];else __wxAppCode__['package/tools/old-for-new/replacement-report/index.wxml'] = $gwx5_XC_40( './package/tools/old-for-new/replacement-report/index.wxml' );
	;__wxRoute = "package/tools/old-for-new/replacement-report/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/old-for-new/replacement-report/index.js";define("package/tools/old-for-new/replacement-report/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),a=d(require("../../../../utils/cache/cacheutil.js")),r=d(require("../../../../service/location.js")),n=d(require("../../../../requests/request.js")),c=d(require("../../../../utils/debounce.js")),o=d(require("../../../../service/user.js")),s=d(require("../../../../utils/dayjs.js"));d(require("../../../../utils/util.js"));function d(e){return e&&e.__esModule?e:{default:e}}Page({data:{newDate:"",newSpecid:0,newMileage:0,oldDate:"",oldBrandid:0,oldSeriesid:0,oldSpecid:0,oldMileage:0,area:{},oldCarPrice:"",newCarPirce:"",priceDifference:"",recommandList:[],pageTypeLinkId:"",submitPhone:"",checkcar:!0,carsInfo:[{isLight:!1,key:"5",value:"急售"},{isLight:!1,key:"10",value:"无事故"},{isLight:!1,key:"15",value:"一手车"},{isLight:!1,key:"20",value:"手续齐全"},{isLight:!1,key:"25",value:"公户车"},{isLight:!1,key:"30",value:"有抵押"}]},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_exchange_result_pv"),r.default.getArea().then((function(a){t.setData(i(i({},e),{},{area:a})),t.getDate("old"),t.getDate("new")}))},onReady:function(){},onShow:function(){var e=this;a.default.get(a.default.USERPHONE).then((function(t){e.setData({submitPhone:t})})).catch((function(t){a.default.get(a.default.InquPhone).then((function(t){e.setData({submitPhone:t})}))}))},onHide:function(){},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},getDate:function(i){var a=this;return t(e().mark((function t(){var r,c,o,s,d,u,l,p,h,f,g,v,b,k,y,m,w,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data,c=r.area,o=c.provinceid,s=c.cityid,d=r.oldDate,u=r.oldMileage,l=r.newDate,p=r.newMileage,h=r.oldSpecid,f=r.newSpecid,g={},"old"==i?g.data={specid:h,firstregtime:d,pid:o,cid:s,mileage:u}:"new"==i&&(g.data={specid:f,firstregtime:l,pid:o,cid:s,mileage:p}),e.prev=3,e.next=6,n.default.getSpecAutoassess(g);case 6:0===(v=e.sent).returncode&&(b=v.result.result,k=b.newcarprice,y=b.conditionb,m=y.split("-"),w=m[1],"old"==i?a.setData({oldCarPrice:w}):"new"==i&&a.setData({newCarPrice:k}),x=(a.data.newCarPrice-a.data.oldCarPrice).toFixed(2),a.setData({priceDifference:x})),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.error("error",e.t0);case 13:case"end":return e.stop()}}),t,null,[[3,10]])})))()},getPublicOrderSuccRecommand:function(){var e=this,t=this;a.default.get("cachekey.InquPhone").then((function(a){var r={data:{cityid:t.data.area.cityid,specid:t.data.newSpecid,phone:a}};n.default.getPublicOrderSuccRecommand(r).then((function(t){var a=t.result.list||[];a=a.map((function(e){return i(i({},e),{},{price:"".concat((e.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((e.MinOriginalPrice/1e4).toFixed(2),"万")})})),e.setData({recommandList:a},(function(){setTimeout((function(){e.observerInquiry()}),500)}))}))}))},handleToInquiry:function(e){var t=e.currentTarget.dataset,i=t.index,a=t.item,r=a.SeriesId,n=a.SpecId,c=this.data.pageTypeLinkId;getApp().inquiry({linkid:c,seriesid:r,specid:n}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:c,position:i,seriesid:r,specid:n})},observerInquiry:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-10,bottom:-10}).observe(".inquiry-box",(function(t){if(0!=t.intersectionRatio){var i=e.data.pageTypeLinkId,a=t.dataset,r=a.index,n=a.item,c=n.SeriesId,o=n.SpecId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:i,position:r,seriesid:c,specid:o})}}))},selCarCity:(0,c.default)((function(e){wx.navigateTo({url:"/view/city/index"})}),300),checkCarChange:function(e){this.setData({checkcar:e.detail.value})},selTags:(0,c.default)((function(e){var t=e.currentTarget.dataset,i=t.index,a=t.item,r=this.data.carsInfo.map((function(e,t){return t===parseInt(i)&&(e.isLight=!a.isLight),e}));this.setData({carsInfo:r})}),300),handleAddCaluation:(0,c.default)((function(e){var t=this.data,i=t.area,a=t.oldDate,r=t.oldBrandid,n=t.oldSeriesid,c=t.oldSpecid,d=t.oldMileage,u=t.selcity,l=t.checkcar,p=t.carsInfo,h=t.submitPhone,f=t.pageTypeLinkId,g=o.default.getUser(),v=p.filter((function(e){return e.isLight})).map((function(e){return e.key})).join(","),b={memberid:g?g.userid:0,pid:i.provinceid,cid:i.cityid,mobile:g&&g.phone?g.phone:h,brandid:r,seriesid:n,specid:c,yearid:(0,s.default)(a).year(),monthid:(0,s.default)(a).month(),mileage:(d/1e4).toFixed(2),sessionid:getApp().globalData.openid||0,tag:v,carpid:u?u.provinceid:0,carcid:u?u.id:0,checkcar:l?10:0,appKey:getApp().globalData.inquiryAppKey,businessId:getApp().globalData.inquiryAppKeyId,linkId:f,keyExt4:getApp().inquiryKeyExt4()},k=getApp().inquiryPhoneEncrypted(b.mobile);k&&(b.mobilePhoneEncrypted=k),this._handleAddCalation(b)})),_handleAddCalation:function(i){return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{type:1,linkid:i.linkId,specid:i.specid,seriesid:i.seriesid})}catch(e){}if(i.mobile){e.next=4;break}return wx.navigateTo({url:"/view/login/login?noauth=1"}),e.abrupt("return");case 4:if(i.carpid&&i.carcid){e.next=7;break}return wx.showToast({icon:"none",title:"请先选择车辆所在地"}),e.abrupt("return");case 7:if(i.checkcar){e.next=10;break}return wx.showToast({icon:"none",title:"请勾同意上门检测"}),e.abrupt("return");case 10:if(i.tag){e.next=13;break}return wx.showToast({icon:"none",title:"请选择车辆概况"}),e.abrupt("return");case 13:return e.prev=13,e.next=16,n.default.addScbCaluation({data:i});case 16:if(0===(a=e.sent).returncode){e.next=19;break}throw a;case 19:e.next=23;break;case 21:e.prev=21,e.t0=e.catch(13);case 23:return e.prev=23,wx.navigateTo({url:"/package/tools/c1-result/index?specid=".concat(i.specid,"&phone=").concat(i.mobile)}),e.finish(23);case 26:case"end":return e.stop()}}),t,null,[[13,21,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/old-for-new/replacement-report/index.js'});require("package/tools/old-for-new/replacement-report/index.js");