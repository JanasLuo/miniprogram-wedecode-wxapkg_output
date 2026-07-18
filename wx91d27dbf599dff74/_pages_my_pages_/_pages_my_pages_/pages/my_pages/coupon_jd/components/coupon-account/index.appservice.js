$gwx18_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_22 || [];
function gz$gwx18_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'nomorepage']],[[6],[[7],[3,'accountInfo']],[3,'isShow']]])
Z([[6],[[7],[3,'accountInfo']],[3,'isShowAssetsTransferBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_22=true;
var x=['./pages/my_pages/coupon_jd/components/coupon-account/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_22_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
var aTG=_v()
_(lSG,aTG)
if(_oz(z,1,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-account/index.wxml'] = [$gwx18_XC_22, './pages/my_pages/coupon_jd/components/coupon-account/index.wxml'];else __wxAppCode__['pages/my_pages/coupon_jd/components/coupon-account/index.wxml'] = $gwx18_XC_22( './pages/my_pages/coupon_jd/components/coupon-account/index.wxml' );
	;__wxRoute = "pages/my_pages/coupon_jd/components/coupon-account/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/coupon_jd/components/coupon-account/index.js";define("pages/my_pages/coupon_jd/components/coupon-account/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){if(o&&o.__esModule)return o;var t={};if(null!=o)for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n]);return t.default=o,t}function t(o){return o&&o.__esModule?o:{default:o}}var n=require("../../../../../common/wqvue/indexv1.2"),e=t(require("../../../../../common/wxcontext")),c=o(require("../../common/model")),r=o(require("../../../../../common/toast/toast")),i=require("../../common/utils"),s=t(require("../../../../../api/Ptag/report_manager_wqvue")),a={props:{msgList:{type:Array},useablenum:{type:Number},nomorepage:{type:Boolean}},store:function(){return{state:{accountInfo:{opt:-1,targetPin:"",curPinType:0,otherPin:"",otherNick:"",otherPinType:0,isShow:!1,couponNum:0,isShowAssetsTransferBtn:!0,imgurl:"https://img11.360buyimg.com/jdphoto/s120x122_jfs/t5683/191/7076936752/5123/834e5571/596dd62bN7a8affc5.png"}},actions:{}}},data:{env:(0,i.getEnv)()},computed:{},created:function(){},mounted:function(){},methods:{initPage:function(){var o=this,t=this.env;"jxwxapp"!=t&&"jdwxapp"!=t&&"weixin"!=t&&"qq"!=t||c.queryUserInfo(o.useablenum).then(function(t){Object.assign(o.accountInfo,t),o.$root.accountInfo.opt=t.opt,o.$root.accountInfo.curPinType=t.curPinType,c.queryUserAllPinInfo(t.otherPin).then(function(t){t.imgurl&&(o.accountInfo.imgurl=t.imgurl),o.accountInfo.otherNick=t.nick})})},changeAccountEvent:function(){var o=this;c.changeAccount(o.accountInfo.otherPin).then(function(t){0==t.retcode?(r.show({icon:r.ICON.SUCCESS,content:"账号切换成功"}),o.$root.loadData()):r.show({icon:r.ICON.ERROR,content:"账号切换失败，请稍后重试"})}).catch(function(o){r.show({icon:r.ICON.ERROR,content:"账号切换失败，请稍后重试"})}),s.default.addPtag("7155.11.29")},gotoAssetsTransfer:function(){var o=this.accountInfo;e.default.isXCX?(getApp().isCouponListNeedRefresh=!0,this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/assetstransfer.shtml?rurl="+encodeURIComponent("/pages/my_pages/coupon/coupon?assetstoast=show")+"&sceneid=521194305&desPin="+o.targetPin+"&curPinType="+o.curPinType})):window.location.href=e.default.JD.url.getPageUrl("https://wqs.jd.com/my/assetstransfer.shtml?rurl="+encodeURIComponent(location.protocol+"//"+location.host+location.pathname+"?assetstoast=show")+"&sceneid=521194305&desPin="+o.targetPin+"&curPinType="+o.curPinType),s.default.addPtag("7155.11.30")},showAccountTipsInfo:function(){0==this.accountInfo.otherPinType?this.$root.modal.show({icon:this.$root.modal.ICON_WARN,content:"该账号是您已绑定的京东账号，已绑定至当前微信账号。切换至该账号后，可查看订单物流信息和使用优惠券、京豆等资产，并可享受完整京东特权。",btns:[{name:"确定",color:"#e93b3d"}]}):this.$root.modal.show({icon:this.$root.modal.ICON_WARN,content:"临时京东账号是微信为您分配的临时账号，该账号仅可用于快捷购物，不可享受完整京东会员特权。",btns:[{name:"确定",color:"#e93b3d"}]})}}};new n.WqComponent(a,"coupon-account");
},{isPage:false,isComponent:true,currentFile:'pages/my_pages/coupon_jd/components/coupon-account/index.js'});require("pages/my_pages/coupon_jd/components/coupon-account/index.js");