$gwx54_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_3 || [];
function gz$gwx54_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_3_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_3=true;
var x=['./miniprogram_npm/yoda_modules/component/yoda/yoda.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_3_1()
var cW=_n('view')
_rz(z,cW,'hidden',0,e,s,gg)
var lY=_mz(z,'yodaimage',['bind:imageevent',1,'id',1,'ref',2],[],e,s,gg)
_(cW,lY)
var aZ=_mz(z,'yodaslider',['bind:sliderevent',4,'id',1,'ref',2],[],e,s,gg)
_(cW,aZ)
var t1=_mz(z,'inference',['bind:inferenceevent',7,'id',1,'ref',2],[],e,s,gg)
_(cW,t1)
var oX=_v()
_(cW,oX)
if(_oz(z,10,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['miniprogram_npm/yoda_modules/component/yoda/yoda.wxml'] = [$gwx54_XC_3, './miniprogram_npm/yoda_modules/component/yoda/yoda.wxml'];else __wxAppCode__['miniprogram_npm/yoda_modules/component/yoda/yoda.wxml'] = $gwx54_XC_3( './miniprogram_npm/yoda_modules/component/yoda/yoda.wxml' );
	;__wxRoute = "miniprogram_npm/yoda_modules/component/yoda/yoda";__wxRouteBegin = true;__wxAppCurrentFile__="miniprogram_npm/yoda_modules/component/yoda/yoda.js";define("miniprogram_npm/yoda_modules/component/yoda/yoda.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("./../../utils/config"),a=require("./../../utils/union"),s=e(require("./../../utils/api")),n=e(require("./../../utils/yodaOwl")),i=new s.default,o=n.default.getInstance();Component({properties:{},props:{onYodaevent:function(e){console.log(e)}},data:{isShow:!1,isPage:!1,showWebview:!1,url:"",marginTop:100,marginLeft:50,env:"",yodaCanvas:"",yodawebGl:""},ready:function(){var e=this;this.triggerEvent("yodaready");var t=!!wx.mtShare;setTimeout((function(){e.createSelectorQuery().select("#yoda_canvas").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&a.fenvp.d(e)}))}),0),setTimeout((function(){e.createSelectorQuery().select("#yoda_webgl").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&a.fenvp.b(e)}))}),0)},methods:{imageRef:function(e){this.Image=e},sliderRef:function(e){this.Slider=e},inferenceRef:function(e){this.Inference=e},init:function(e){var t=this,s=e.requestCode,n=e.appletsfp,i=e.env,r=e.isPage,l=e.helpUrl;o.init(s,i),a.fenvp.a(),this.setData({isShow:!0,isPage:r,requestCode:s,appletsfp:n,env:i,helpUrl:l},(function(){switch(!t.Image&&t.selectComponent&&(t.Image=t.selectComponent("#image")),!t.Slider&&t.selectComponent&&(t.Slider=t.selectComponent("#slider")),!t.Inference&&t.selectComponent&&(t.Inference=t.selectComponent("#inference"),wx.getSystemInfo({success:function(e){var a=(e.windowWidth-284)/2,s=(e.windowHeight-250)/2;t.setData({marginLeft:a,marginTop:s})}})),t.yodaUrl="https://verify.meituan.com",i){case"staging":t.yodaUrl="https://verify.inf.st.meituan.com";break;case"test":t.yodaUrl="https://verify.inf.test.meituan.com";break;case"dev":t.yodaUrl="https://verify.inf.dev.meituan.com"}getApp().globalData||(getApp().globalData={}),getApp().globalData.yodaUrl=t.yodaUrl;var e=t;if(r){var a=getApp().globalData.yodaPageData;a.isPage=!0,e.setStorage({data:a,requestCode:s,appletsfp:n,env:i})}else t.fetchPageData(s,n,i)}))},fetchPageData:function(e,t,a){var s=this;i.getPageData(e,2).then((function(n){var i=n.status,o=n.error,r=n.data;0===i?s.failBack(o.code,o.msg):(r.isPage=!1,r.requestCode=e,s.setStorage({data:r,requestCode:e,appletsfp:t,env:a}))})).catch((function(e){s.failBack(999014,"接口异常:"+e.message)}))},setStorage:function(e){var t=e.data,a=e.requestCode,s=e.appletsfp,n=e.env,i=this;if(i.setData({isPage:t.isPage,listIndex:t.listIndex||0}),getApp().globalData.yoda_component_data=t,this.setData({type:Number(t.type),requestCode:a,appletsfp:s}),t.type)i.loadComponent({type:Number(t.type),requestCode:a,appletsfp:s,env:n});else{var o=t.riskLevel.split("|"),r=[];o.forEach((function(e){r.push(e.split(","))})),t.type=r[t.defaultIndex||0][0],t.riskGroup=r,t.listIndex=t.defaultIndex||0,i.loadComponent({type:Number(t.type),requestCode:a,appletsfp:s,env:n})}},loadComponent:function(e){var t=e.type,a=e.requestCode,s=e.appletsfp,n=e.env,i=this.data.helpUrl,r=this.data.isPage;switch(o.pv("/component_"+t),t){case 1:this.Image.showImage({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;case 71:this.Slider.showSlider({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;case 130:this.Inference.showInference({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;default:this.toHtml(a,n)}},toHtml:function(e,t){var a=["requestCode="+e,"succCallbackKNBFun=mp_call","env="+t];a=a.join("&");var s=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+a;this.setData({showWebview:!0,url:s})},onPostMessage:function(e){var t=e.detail.data,a=t[t.length-1];if(a.requestCode&&a.responseCode)this.successBack(a.requestCode,a.responseCode);else{var s=a.code||"101303",n=a.msg||"小程序验证调用H5页面验证失败";this.failBack(s,n)}},failBack:function(e,a){var s=this;wx.showToast({icon:"none",title:a,content:a,complete:function(){s.triggerEvent?s.triggerEvent("yodaevent",{status:t.callStatus.FAIL,code:e,msg:a},{bubbles:!0,composed:!0}):s.props.onYodaevent({status:t.callStatus.FAIL,code:e,msg:a})}})},successBack:function(e,a){this.triggerEvent?this.triggerEvent("yodaevent",{status:t.callStatus.SUCCESS,requestCode:e,responseCode:a},{bubbles:!0,composed:!0}):this.props.onYodaevent({status:t.callStatus.SUCCESS,requestCode:e,responseCode:a})},yodaCallEvent:function(e){var t=e.detail||e,a=t.status;1===a&&this.verifyOk(t),0===a&&this.verifyFail(t)},verifyOk:function(e){var t=e.nextVerifyMethodId;if(t)this.nextVerify(t);else{var a=e.requestCode,s=e.responseCode;this.successBack(a,s)}},verifyFail:function(e){var t=e.code,a=e.msg,s=e.requestCode;s?this.nextPage(s):this.failBack(t,a)},nextPage:function(e){var t=this.data,a=t.appletsfp,s=t.isPage,n=t.env;s?i.nextPMVerify(e):this.fetchPageData(e,a,n)},nextVerify:function(e){var t=this.data,a=t.requestCode,s=t.appletsfp,n=t.isPage,o=t.listIndex,r=t.env;n?i.nextVerify(o,e):this.loadComponent({type:Number(e),requestCode:a,appletsfp:s,env:r})}}})}();
},{isPage:false,isComponent:true,currentFile:'miniprogram_npm/yoda_modules/component/yoda/yoda.js'});require("miniprogram_npm/yoda_modules/component/yoda/yoda.js");