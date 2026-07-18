$gwx49_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_9 || [];
function gz$gwx49_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'=='],[[7],[3,'packageType']],[1,1]])
Z([3,'middle-popup-container'])
Z([[7],[3,'amount']])
Z([3,'closeClick'])
Z([3,'middle-popup-close-button'])
Z([3,'https://p0.meituan.net/ingee/23a3985130d35ba5ff6df3e1779e3f942514.png'])
Z([[2,'||'],[[2,'=='],[[7],[3,'packageType']],[1,2]],[[2,'=='],[[7],[3,'packageType']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_9=true;
var x=['./gcpoi/components/coupon-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_9_1()
var cRC=_n('view')
_rz(z,cRC,'class',0,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,1,e,s,gg)){hSC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',2,e,s,gg)
var cUC=_n('scroll-number')
_rz(z,cUC,'value',3,e,s,gg)
_(oTC,cUC)
var oVC=_mz(z,'image',['bindtap',4,'class',1,'src',2],[],e,s,gg)
_(oTC,oVC)
_(hSC,oTC)
}
else if(_oz(z,7,e,s,gg)){hSC.wxVkey=2
}
else{hSC.wxVkey=3
}
hSC.wxXCkey=1
hSC.wxXCkey=3
_(r,cRC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/coupon-popup/index.wxml'] = [$gwx49_XC_9, './gcpoi/components/coupon-popup/index.wxml'];else __wxAppCode__['gcpoi/components/coupon-popup/index.wxml'] = $gwx49_XC_9( './gcpoi/components/coupon-popup/index.wxml' );
	;__wxRoute = "gcpoi/components/coupon-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/coupon-popup/index.js";define("gcpoi/components/coupon-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/util.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),t=getApp();Component({properties:{source:{type:String,default:""},scrollTop:{type:Number,observer:"handleScroll"}},data:{title:"",amount:null,couponDesc:"",timeRemains:(0,e.timeFormat)(0),packageType:e.RedPackageShowType.None},attached:function(){var e=this.properties.source;e&&"couponCode"==e&&this.fetchCouponData()},ready:function(){var a=this;this.handleScrollEnd=(0,e.debounce)((function(){a.data.packageType===e.RedPackageShowType.SideScrolling&&a.setData({packageType:e.RedPackageShowType.SideBarType})}),1e3)},methods:{fetchCouponData:function(){var e=this,i={category:"99001002",app:"pc",clienttp:"iBan",userid:t.globalData.userId||0,uuid:t.globalData.uuid||"",openId:t.globalData.openId||"",cityId:t.globalData.cityInfo.id||10,biz:19};a.request({url:"".concat("https://ihotel.meituan.com","/campaigns/v1/adverts/details"),data:i,useSign:!0,useSignAndSiua:!0,header:{appName:"meituan"},method:"GET",success:function(a){var t=a.data;if(t&&t.data&&t.data.length>0){var i=t.data[0].advertVoucherResult;if(i&&i.voucherDetails&&i.voucherDetails.length>0){var n=i.voucherDetails[0];e.onReceiveData(n)}}}})},onReceiveData:function(a){var t=this;if(a){this.setData({amount:a.value,title:a.title||"恭喜您获得红包",couponDesc:"丽人团购满".concat(a.minmoney,"元可用"),packageType:e.RedPackageShowType.MiddleType});var i=a.endTime-a.startTime,n=setInterval((function(){(i-=1)<=0&&(i=0,n&&clearInterval(n),t.setData({packageType:e.RedPackageShowType.None})),t.setData({timeRemains:(0,e.timeFormat)(i)})}),1e3)}},handleScroll:function(){this.data.packageType===e.RedPackageShowType.SideBarType&&this.setData({packageType:e.RedPackageShowType.SideScrolling}),this.handleScrollEnd&&this.handleScrollEnd()},confirmClick:function(){this._animate(),this.triggerEvent("refresh")},closeClick:function(){this._animate(),this.triggerEvent("refresh")},_animate:function(){var t=this;try{var i=a.getSystemInfoSync(),n=5*(.5*i.windowWidth-50),o=5*(.5*i.windowHeight-168);this.animate(".middle-popup-container",[{opacity:1,width:[1,1],translateX:0,translateY:-50},{opacity:.2,scale:[.2,.2],translateX:n,translateY:o}],300,(function(){t.setData({packageType:e.RedPackageShowType.SideBarType})}))}catch(e){}}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/coupon-popup/index.js'});require("gcpoi/components/coupon-popup/index.js");