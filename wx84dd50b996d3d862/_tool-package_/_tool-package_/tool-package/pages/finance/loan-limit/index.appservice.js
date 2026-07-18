$gwx10_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_38 || [];
function gz$gwx10_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCode']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_38=true;
var x=['./tool-package/pages/finance/loan-limit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_38_1()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
}
var oFL=_n('app-privacy-setting')
_rz(z,oFL,'id',1,e,s,gg)
_(r,oFL)
cEL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/loan-limit/index.wxml'] = [$gwx10_XC_38, './tool-package/pages/finance/loan-limit/index.wxml'];else __wxAppCode__['tool-package/pages/finance/loan-limit/index.wxml'] = $gwx10_XC_38( './tool-package/pages/finance/loan-limit/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/loan-limit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/loan-limit/index.js";define("tool-package/pages/finance/loan-limit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../../../utils/cache/cacheutil.js")),i=d(require("../../../../requests/request.js")),r=d(require("../../../../utils/debounce.js")),s=d(require("../../../../utils/util.js")),c=require("../../../utils/finance.js"),o=require("../../../../utils/city.js"),u=require("../../../../utils/verify");function d(e){return e&&e.__esModule?e:{default:e}}var l=getApp().AH_STAT;function p(e,t,a){var n,i=0;switch(e){case 34:i=1e4;break;case 35:case 17:i=2e4}return n=.9+(t?.1:0)+(a>1?.3:0),Math.floor(i/2*36/1.075*n)}Page({data:{inquiryOptions:(0,c.getInquiryOptions)("annualIncome-insurance-buyTime-marital"),objectId:0,linkid:"",cityInfo:{cityId:0,cityName:""},specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:""},submitName:"",submitPhone:"",selectedSpec:"",reloadPage:"",statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},onLoad:function(e){var n=this;l.Event.stat("evt","pv","auto_10%_down_payment_loan_details_pv"),this.setData({objectId:e.objectid,linkid:e.linkid||"xs_iOS_9999999999_XCXJRZZCDKEDMRXS_0000_2sW3fIoQ","specInfo.seriesId":e.seriesid||0,"specInfo.specId":e.specid||0,"cityInfo.cityId":e.cityid?parseInt(e.cityid):0,"cityInfo.cityName":e.cityid?(0,o.retrievalCity)(e.cityid).cname:""},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getBaseData();case 2:case"end":return e.stop()}}),e)}))))},onReady:function(){var e=this;n.default.get("cachekey.InquName").then((function(t){e.setData({submitName:t})})),n.default.get(n.default.USERPHONE).then((function(t){if(!t)throw n.default.remove(n.default.USERPHONE),0;e.setData({submitPhone:t})})).catch((function(t){n.default.get(n.default.InquPhone).then((function(t){t?e.setData({submitPhone:t}):e.setData({showCode:!0})})).catch((function(){e.setData({showCode:!0})}))}))},onShow:function(){var e=this,n=this.data,i=n.specInfo,r=n.selectedSpec,s=n.cityInfo,c=n.selectedCity,o=n.reloadPage;o&&wx.redirectTo({url:o}),r&&(parseInt(i.specId)!==parseInt(r.specid)&&this.setData({"specInfo.specId":r.specid},a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getBaseData();case 2:case"end":return t.stop()}}),a)})))),this.data.selectedSpec=""),c&&(s.cityId!==c.cityid&&this.setData({cityInfo:{cityId:c.cityid,cityName:c.cityname}}),this.data.selectedCity="")},selectCar:(0,r.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=zaishou"})}),300),toSelectCity:(0,r.default)((function(e){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index"})}),300),submitPhoneCin:function(e){this.setData({showCode:!0,submitPhone:e.detail.value})},submitCodeCin:function(e){this.setData({codeValue:e.detail.value})},selectOptions:(0,r.default)((function(t){var a=t.currentTarget.dataset,n=a.index,i=a.item,r="inquiryOptions[".concat(n,"].current");this.setData(e({},r,i.key))}),300),checkXieyi:(0,r.default)((function(){this.setData({checkXieyi:!this.data.checkXieyi})}),300),readXieyi:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/agreed"))})}),300),readShengming:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/announcement"))})}),300),getBaseData:function(){var e=this;return a(t().mark((function a(){var n,r,s,c,o,u,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.specInfo,t.prev=1,t.next=4,i.default.getSpecInfoquick({data:{specid:n.specId}});case 4:if(0!==(r=t.sent).returncode){t.next=17;break}s=r.result,c=s.series,o=s.seriesid,u=s.specid,d=s.specname,l=s.seriesinfo,n.brandId=l.brandid,n.brandName=l.brandname,n.brandName=l.brandname,n.seriesId=o,n.seriesName=c,n.specId=u,n.specName=d,e.setData({specInfo:n}),t.next=18;break;case 17:throw r;case 18:t.next=24;break;case 20:t.prev=20,t.t0=t.catch(1),console.error("获取车型信息",t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 24:case"end":return t.stop()}}),a,null,[[1,20]])})))()},inquiryClick:(0,r.default)(function(){var e=a(t().mark((function e(a){var n,i,r,o,d,l,p,f,h,y,m,b,I,x,w,g,v;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,i=n.linkid,r=n.submitPhone,o=n.specInfo,d=o.brandId,l=o.seriesId,p=o.specId,f=n.cityInfo,h=n.checkXieyi,y=n.inquiryOptions,f.cityId){e.next=4;break}return wx.showToast({icon:"none",title:"请先选择提车城市"}),e.abrupt("return");case 4:if(!(m=s.default.regExpPhone(r))){e.next=8;break}return wx.showToast({icon:"none",title:m}),e.abrupt("return");case 8:if(!((b=y.filter((function(e){return 99===e.current}))).length>0)){e.next=12;break}return wx.showToast({icon:"none",title:b[0].errorText}),e.abrupt("return");case 12:if(!this.data.showCode||this.data.codeValue){e.next=15;break}return wx.showToast({icon:"none",title:"请输入验证码"}),e.abrupt("return");case 15:if(h){e.next=18;break}return wx.showToast({icon:"none",title:"请阅读并同意信息保护声明"}),e.abrupt("return");case 18:if(!this.data.showCode){e.next=30;break}return e.prev=19,e.next=22,(0,u.smsValidateCode)(r,this.data.codeValue);case 22:if(e.sent){e.next=26;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 26:e.next=30;break;case 28:e.prev=28,e.t0=e.catch(19);case 30:I=(0,c.getCurrentByKey)(y,"annualIncome"),x=(0,c.getCurrentByKey)(y,"insurance"),w=(0,c.getCurrentByKey)(y,"buyTime"),g=(0,c.getCurrentByKey)(y,"marital"),v={stageType:14,originType:24,activityType:381,appKey:getApp().globalData.inquiryAppKey,businessId:getApp().globalData.inquiryAppKeyId,isPrivate:0,allotSellerIdBatch:"",buyCityId:f.cityId,cityId:f.cityId,annualIncome:I,insurance:x,buyTime:w,marital:g,brandId:d,seriesId:l,specId:p,mobile:r,linkId:i},this._inquiry(v);case 36:case"end":return e.stop()}}),e,this,[[19,28]])})));return function(t){return e.apply(this,arguments)}}(),300),_inquiry:function(e){var r=this;return a(t().mark((function a(){var c,o,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.postFinanceZhizu({data:e});case 3:if(0!==(c=t.sent).code||!c.data.length){t.next=11;break}n.default.put(n.default.InquPhone,e.mobile,-1),o=p(e.annualIncome,e.insurance,e.marital),d=s.default.setQueryParam({loadStr:s.default.outputdollars(o),cityId:e.cityId}),wx.navigateTo({url:"/tool-package/pages/finance/loan-limit-result/index".concat(d)}),t.next=12;break;case 11:throw c;case 12:t.next=17;break;case 14:t.prev=14,t.t0=t.catch(0),console.error("询价逻辑",t.t0);case 17:return t.prev=17,r.setData({showCode:!1}),(0,u.clearCountDown)(r),t.finish(17);case 21:case"end":return t.stop()}}),a,null,[[0,14,17,21]])})))()},getCodeTap:function(){var e=this.data.submitPhone;if(""!=e){var t=s.default.regExpPhone(e);t?wx.showToast({icon:"none",title:t}):(0,u.smsSendCode)(this,{keyName:"codeTime",mobile:e})}else wx.showToast({icon:"none",title:"请输入手机号"})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/loan-limit/index.js'});require("tool-package/pages/finance/loan-limit/index.js");