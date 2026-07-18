$gwx67_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_74 || [];
function gz$gwx67_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isShow']]])
Z([3,'yodaCallEvent'])
Z([3,'image'])
Z([3,'imageRef'])
Z(z[1])
Z([3,'slider'])
Z([3,'sliderRef'])
Z(z[1])
Z([3,'inference'])
Z([3,'inferenceRef'])
Z([[7],[3,'showWebview']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_74=true;
var x=['./waimai-mt-sub-2/packages/yoda/component/yoda/yoda.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_74_1()
var oLJB=_n('view')
_rz(z,oLJB,'hidden',0,e,s,gg)
var oNJB=_mz(z,'yodaimage',['bind:imageevent',1,'id',1,'ref',2],[],e,s,gg)
_(oLJB,oNJB)
var lOJB=_mz(z,'yodaslider',['bind:sliderevent',4,'id',1,'ref',2],[],e,s,gg)
_(oLJB,lOJB)
var aPJB=_mz(z,'inference',['bind:inferenceevent',7,'id',1,'ref',2],[],e,s,gg)
_(oLJB,aPJB)
var cMJB=_v()
_(oLJB,cMJB)
if(_oz(z,10,e,s,gg)){cMJB.wxVkey=1
}
cMJB.wxXCkey=1
_(r,oLJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/yoda/component/yoda/yoda.wxml'] = [$gwx67_XC_74, './waimai-mt-sub-2/packages/yoda/component/yoda/yoda.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/yoda/component/yoda/yoda.wxml'] = $gwx67_XC_74( './waimai-mt-sub-2/packages/yoda/component/yoda/yoda.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/yoda/component/yoda/yoda";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/yoda/component/yoda/yoda.js";define("waimai-mt-sub-2/packages/yoda/component/yoda/yoda.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,a=e.wx,s=e.getApp;function n(e){return e&&e.__esModule?e:{default:e}}var i=require("../../utils/config.js"),o=require("../../utils/union.js"),r=n(require("../../utils/api.js")),l=n(require("../../utils/yodaOwl.js")),p=new r.default,c=l.default.getInstance();t({properties:{},props:{onYodaevent:function(e){}},data:{isShow:!1,isPage:!1,showWebview:!1,url:"",marginTop:100,marginLeft:50,env:"",yodaCanvas:"",yodawebGl:""},ready:function(){var e=this;this.triggerEvent("yodaready");var t=!!a.mtShare;setTimeout((function(){e.createSelectorQuery().select("#yoda_canvas").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&o.fenvp.d(e)}))}),0),setTimeout((function(){e.createSelectorQuery().select("#yoda_webgl").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&o.fenvp.b(e)}))}),0)},methods:{imageRef:function(e){this.Image=e},sliderRef:function(e){this.Slider=e},inferenceRef:function(e){this.Inference=e},init:function(e){var t=this,n=e.requestCode,i=e.appletsfp,r=e.env,l=e.isPage,p=e.helpUrl;c.init(n,r),o.fenvp.a(),this.setData({isShow:!0,isPage:l,requestCode:n,appletsfp:i,env:r,helpUrl:p},(function(){switch(!t.Image&&t.selectComponent&&(t.Image=t.selectComponent("#image")),!t.Slider&&t.selectComponent&&(t.Slider=t.selectComponent("#slider")),!t.Inference&&t.selectComponent&&(t.Inference=t.selectComponent("#inference"),a.getSystemInfo({success:function(e){var a=(e.windowWidth-284)/2,s=(e.windowHeight-250)/2;t.setData({marginLeft:a,marginTop:s})}})),t.yodaUrl="https://verify.meituan.com",r){case"staging":t.yodaUrl="https://verify.inf.st.meituan.com";break;case"test":t.yodaUrl="https://verify.inf.test.meituan.com";break;case"dev":t.yodaUrl="https://verify.inf.dev.meituan.com"}s().globalData||(s().globalData={}),s().globalData.yodaUrl=t.yodaUrl;var e=t;if(l){var o=s().globalData.yodaPageData;o.isPage=!0,e.setStorage({data:o,requestCode:n,appletsfp:i,env:r})}else t.fetchPageData(n,i,r)}))},fetchPageData:function(e,t,a){var s=this;p.getPageData(e,2).then((function(n){var i=n.status,o=n.error,r=n.data;0===i?s.failBack(o.code,o.msg):(r.isPage=!1,r.requestCode=e,s.setStorage({data:r,requestCode:e,appletsfp:t,env:a}))})).catch((function(e){s.failBack(999014,"接口异常:"+e.message)}))},setStorage:function(e){var t=e.data,a=e.requestCode,n=e.appletsfp,i=e.env,o=this;if(o.setData({isPage:t.isPage,listIndex:t.listIndex||0}),s().globalData.yoda_component_data=t,this.setData({type:Number(t.type),requestCode:a,appletsfp:n}),t.type)o.loadComponent({type:Number(t.type),requestCode:a,appletsfp:n,env:i});else{var r=t.riskLevel.split("|"),l=[];r.forEach((function(e){l.push(e.split(","))})),t.type=l[t.defaultIndex||0][0],t.riskGroup=l,t.listIndex=t.defaultIndex||0,o.loadComponent({type:Number(t.type),requestCode:a,appletsfp:n,env:i})}},loadComponent:function(e){var t=e.type,a=e.requestCode,s=e.appletsfp,n=e.env,i=this.data.helpUrl,o=this.data.isPage;switch(c.pv("/component_"+t),t){case 1:this.Image.showImage({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;case 71:this.Slider.showSlider({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;case 130:this.Inference.showInference({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;default:this.toHtml(a,n)}},toHtml:function(e,t){var a=["requestCode="+e,"succCallbackKNBFun=mp_call","env="+t];a=a.join("&");var s=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+a;this.setData({showWebview:!0,url:s})},onPostMessage:function(e){var t=e.detail.data,a=t[t.length-1];if(a.requestCode&&a.responseCode)this.successBack(a.requestCode,a.responseCode);else{var s=a.code||"101303",n=a.msg||"小程序验证调用H5页面验证失败";this.failBack(s,n)}},failBack:function(e,t){var s=this;a.showToast({icon:"none",title:t,content:t,complete:function(){s.triggerEvent?s.triggerEvent("yodaevent",{status:i.callStatus.FAIL,code:e,msg:t},{bubbles:!0,composed:!0}):s.props.onYodaevent({status:i.callStatus.FAIL,code:e,msg:t})}})},successBack:function(e,t){this.triggerEvent?this.triggerEvent("yodaevent",{status:i.callStatus.SUCCESS,requestCode:e,responseCode:t},{bubbles:!0,composed:!0}):this.props.onYodaevent({status:i.callStatus.SUCCESS,requestCode:e,responseCode:t})},yodaCallEvent:function(e){var t=e.detail||e,a=t.status;1===a&&this.verifyOk(t),0===a&&this.verifyFail(t)},verifyOk:function(e){var t=e.nextVerifyMethodId;if(t)this.nextVerify(t);else{var a=e.requestCode,s=e.responseCode;this.successBack(a,s)}},verifyFail:function(e){var t=e.code,a=e.msg,s=e.requestCode;s?this.nextPage(s):this.failBack(t,a)},nextPage:function(e){var t=this.data,a=t.appletsfp,s=t.isPage,n=t.env;s?p.nextPMVerify(e):this.fetchPageData(e,a,n)},nextVerify:function(e){var t=this.data,a=t.requestCode,s=t.appletsfp,n=t.isPage,i=t.listIndex,o=t.env;n?p.nextVerify(i,e):this.loadComponent({type:Number(e),requestCode:a,appletsfp:s,env:o})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/yoda/component/yoda/yoda.js'});require("waimai-mt-sub-2/packages/yoda/component/yoda/yoda.js");