$gwx5_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_51 || [];
function gz$gwx5_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'handlerGobackClick'])
Z([3,'#000000'])
Z([3,'black'])
Z([3,'估值'])
Z([[2,'?:'],[[6],[[7],[3,'priceList']],[3,'length']],[[7],[3,'priceList']],[[4],[[5],[[5],[[5],[1,'暂无报价']],[1,'暂无报价']],[1,'暂无报价']]]])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_51=true;
var x=['./package/tools/valuation/valuation-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_51_1()
var oNL=_n('view')
_rz(z,oNL,'class',0,e,s,gg)
var cPL=_mz(z,'app-navigation',['back',1,'background',1,'bindback',2,'color',3,'iconTheme',4,'title',5],[],e,s,gg)
_(oNL,cPL)
var hQL=_n('slideCard')
_rz(z,hQL,'priceList',7,e,s,gg)
_(oNL,hQL)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,8,e,s,gg)){fOL.wxVkey=1
}
fOL.wxXCkey=1
_(r,oNL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/valuation/valuation-success/index.wxml'] = [$gwx5_XC_51, './package/tools/valuation/valuation-success/index.wxml'];else __wxAppCode__['package/tools/valuation/valuation-success/index.wxml'] = $gwx5_XC_51( './package/tools/valuation/valuation-success/index.wxml' );
	;__wxRoute = "package/tools/valuation/valuation-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/valuation/valuation-success/index.js";define("package/tools/valuation/valuation-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/defineProperty"),i=u(require("../../../../utils/cache/cacheutil.js")),n=u(require("../../../../requests/request.js")),r=u(require("../../../../service/location.js")),s=u(require("../../../../utils/debounce.js")),c=u(require("../../../../service/user.js")),d=u(require("../../../../utils/aes.js"));function u(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData.isIphoneX;Page({data:a(a(a(a(a(a(a(a(a({isIphoneX:o,linkId:"",priceList:[],brandid:0,seriesid:0,seriesName:"",specid:0,specName:"",date:"",mileage:""},"specid",""),"carImg",""),"area",""),"selcity",""),"checkcar",!0),"carsInfo",[{isLight:!1,key:"5",value:"急售"},{isLight:!1,key:"10",value:"无事故"},{isLight:!1,key:"15",value:"一手车"},{isLight:!1,key:"20",value:"手续齐全"},{isLight:!1,key:"25",value:"公户车"},{isLight:!1,key:"30",value:"有抵押"}]),"key2","apisx."),"keyT","com"),"keyOne","che168."),onLoad:function(e){var t=this;this.data.linkId=e.linkId||"",getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_valuation_result_pv");var a=e.date,i=e.mileage,n=e.brandid,s=e.seriesid,c=e.seriesName,d=e.specid,u=e.specName;a=a.replace("-","年"),r.default.getArea().then((function(r){t.setData({seriesName:c,specName:u,seriesid:s,brandid:n,mileage:i,specid:d,date:a,area:r}),t.getDate(e)}))},onShow:function(){var e=this;i.default.get(i.default.USERPHONE).then((function(t){e.setData({submitPhone:t})})).catch((function(t){i.default.get(i.default.InquPhone).then((function(t){e.setData({submitPhone:t})}))}))},getCurLocation:function(a){var i=this;return t(e().mark((function t(){var n,s,c,d,u,o,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.date,s=a.mileage,c=a.brandid,d=a.seriesid,u=a.seriesName,o=a.specid,l=a.specName,e.prev=1,e.next=4,r.default.getArea();case 4:p=e.sent,i.setData({seriesName:u,specName:l,seriesid:d,brandid:c,mileage:s,specid:o,date:n,area:p}),i.getDate(a),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(1);case 11:case"end":return e.stop()}}),t,null,[[1,9]])})))()},handleBack:function(){wx.navigateBack({delta:1})},getDate:function(a){var i=this;return t(e().mark((function t(){var r,s,c,d,u,o,l,p,h,f,g,v,m,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.date,s=a.mileage,c=a.specid,d=i.data.area,u=d.provinceid,o=d.cityid,l={data:{specid:c,firstregtime:r,pid:u,cid:o,mileage:s*=1e4}},e.prev=4,e.next=7,n.default.getSpecAutoassess(l);case 7:0===(p=e.sent).returncode&&(h=p.result.result,f=h.conditiona,g=h.conditionb,v=h.conditionc,m=h.url,(k=[]).push(v),k.push(g),k.push(f),k.map((function(e,t){var a=e.split("-");k[t]="".concat(a[0],"-").concat(a[2])})),i.setData({priceList:k,carImg:m})),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(4);case 13:case"end":return e.stop()}}),t,null,[[4,11]])})))()},selCarCity:(0,s.default)((function(e){wx.navigateTo({url:"/view/city/index"})}),300),checkCarChange:function(e){this.setData({checkcar:e.detail.value})},selTags:(0,s.default)((function(e){var t=e.currentTarget.dataset,a=t.index,i=t.item,n=this.data.carsInfo.map((function(e,t){return t===parseInt(a)&&(e.isLight=!i.isLight),e}));this.setData({carsInfo:n})}),300),handleAddCaluation:(0,s.default)((function(e){var t=this.data,a=t.linkId,i=t.brandid,n=t.seriesid,r=t.specid,s=t.area,u=(t.date,t.mileage),o=(t.selcity,t.checkcar),l=t.carsInfo,p=t.submitPhone,h=t.key2,f=t.keyOne,g=t.keyT,v=c.default.getUser(),m=(l.filter((function(e){return e.isLight})).map((function(e){return e.key})).join(","),v&&v.phone?v.phone:p),k=(d.default.AES.encrypt(m,d.default.enc.Utf8.parse("".concat(h).concat(f).concat(g)),{iv:d.default.enc.Utf8.parse("0000000000000000"),mode:d.default.mode.CBC,padding:d.default.pad.Pkcs7}).toString(),{memberid:v?v.userid:0,pid:s.provinceid,cid:s.cityid,aid:s.countyid,mobile:v&&v.phone?v.phone:p,brandid:i,seriesid:n,specid:r,mileage:String(u),sessionid:getApp().globalData.openid||0,carpid:s.provinceid,carcid:s.cityid,checkcar:o?10:0,appKey:getApp().globalData.inquiryAppKey,linkId:a,keyExt4:getApp().inquiryKeyExt4(),keySupplyBusinessId:"44"}),b=getApp().inquiryPhoneEncrypted(k.mobile);b&&(k.mobilePhoneEncrypted=b),this._handleAddCalation(k)})),_handleAddCalation:function(a){return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{type:1,linkid:a.linkId,specid:a.specid,seriesid:a.seriesid})}catch(e){}if(a.mobile){e.next=4;break}return wx.navigateTo({url:"/view/login/login?noauth=1"}),e.abrupt("return");case 4:if(a.carpid&&a.carcid){e.next=7;break}return wx.showToast({icon:"none",title:"请先选择车辆所在地"}),e.abrupt("return");case 7:if(a.checkcar){e.next=10;break}return wx.showToast({icon:"none",title:"请勾同意上门检测"}),e.abrupt("return");case 10:return e.prev=10,e.next=13,n.default.addScbCaluation({data:a});case 13:if(0===(i=e.sent).returncode){e.next=16;break}throw i;case 16:e.next=20;break;case 18:e.prev=18,e.t0=e.catch(10);case 20:return e.prev=20,wx.navigateTo({url:"/package/tools/c1-result/index?specid=".concat(a.specid,"&phone=").concat(a.mobile)}),e.finish(20);case 23:case"end":return e.stop()}}),t,null,[[10,18,20,23]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/valuation/valuation-success/index.js'});require("package/tools/valuation/valuation-success/index.js");