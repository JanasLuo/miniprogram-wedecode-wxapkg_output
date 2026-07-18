$gwx40_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_14 || [];
function gz$gwx40_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_14_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_14=true;
var x=['./youxuan-sub-3/176e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_14_1()
var o4I=_n('view')
_rz(z,o4I,'hidden',0,e,s,gg)
var a6I=_mz(z,'cbcc',['bind:imageevent',1,'id',1,'ref',2],[],e,s,gg)
_(o4I,a6I)
var t7I=_mz(z,'adaa',['bind:sliderevent',4,'id',1,'ref',2],[],e,s,gg)
_(o4I,t7I)
var e8I=_mz(z,'cecb',['bind:inferenceevent',7,'id',1,'ref',2],[],e,s,gg)
_(o4I,e8I)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,10,e,s,gg)){l5I.wxVkey=1
}
l5I.wxXCkey=1
_(r,o4I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/176e.wxml'] = [$gwx40_XC_14, './youxuan-sub-3/176e.wxml'];else __wxAppCode__['youxuan-sub-3/176e.wxml'] = $gwx40_XC_14( './youxuan-sub-3/176e.wxml' );
	;__wxRoute = "youxuan-sub-3/176e";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/176e.js";define("youxuan-sub-3/176e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./76a9.js"),s=e().yx_req("./b8a1.js")(t);function n(e){return e&&e.__esModule?e:{default:e}}var i=require("./a4f6.js"),o=require("./f9d2.js"),r=n(require("./650a.js")),l=n(require("./49df.js")),p=new r.default,c=l.default.getInstance();s({properties:{},props:{onYodaevent:function(e){}},data:{isShow:!1,isPage:!1,showWebview:!1,url:"",marginTop:100,marginLeft:50,env:"",yodaCanvas:"",yodawebGl:""},ready:function(){var e=this;this.triggerEvent("yodaready");var t=!!a.mtShare;setTimeout((function(){e.createSelectorQuery().select("#yoda_canvas").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&o.fenvp.d(e)}))}),0),setTimeout((function(){e.createSelectorQuery().select("#yoda_webgl").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&o.fenvp.b(e)}))}),0)},methods:{imageRef:function(e){this.Image=e},sliderRef:function(e){this.Slider=e},inferenceRef:function(e){this.Inference=e},init:function(t){var s=this,n=t.requestCode,i=t.appletsfp,r=t.env,l=t.isPage,p=t.helpUrl;c.init(n,r),o.fenvp.a(),this.setData({isShow:!0,isPage:l,requestCode:n,appletsfp:i,env:r,helpUrl:p},(function(){switch(!s.Image&&s.selectComponent&&(s.Image=s.selectComponent("#image")),!s.Slider&&s.selectComponent&&(s.Slider=s.selectComponent("#slider")),!s.Inference&&s.selectComponent&&(s.Inference=s.selectComponent("#inference"),a.getSystemInfo({success:function(e){var t=(e.windowWidth-284)/2,a=(e.windowHeight-250)/2;s.setData({marginLeft:t,marginTop:a})}})),s.yodaUrl="https://verify.meituan.com",r){case"staging":s.yodaUrl="https://verify.inf.st.meituan.com";break;case"test":s.yodaUrl="https://verify.inf.test.meituan.com";break;case"dev":s.yodaUrl="https://verify.inf.dev.meituan.com"}e().globalData||(e().globalData={}),e().globalData.yodaUrl=s.yodaUrl;var t=s;if(l){var o=e().globalData.yodaPageData;o.isPage=!0,t.setStorage({data:o,requestCode:n,appletsfp:i,env:r})}else s.fetchPageData(n,i,r)}))},fetchPageData:function(e,t,a){var s=this;p.getPageData(e,2).then((function(n){var i=n.status,o=n.error,r=n.data;0===i?s.failBack(o.code,o.msg):(r.isPage=!1,r.requestCode=e,s.setStorage({data:r,requestCode:e,appletsfp:t,env:a}))})).catch((function(e){s.failBack(999014,"接口异常:"+e.message)}))},setStorage:function(t){var a=t.data,s=t.requestCode,n=t.appletsfp,i=t.env,o=this;if(o.setData({isPage:a.isPage,listIndex:a.listIndex||0}),e().globalData.yoda_component_data=a,this.setData({type:Number(a.type),requestCode:s,appletsfp:n}),a.type)o.loadComponent({type:Number(a.type),requestCode:s,appletsfp:n,env:i});else{var r=a.riskLevel.split("|"),l=[];r.forEach((function(e){l.push(e.split(","))})),a.type=l[a.defaultIndex||0][0],a.riskGroup=l,a.listIndex=a.defaultIndex||0,o.loadComponent({type:Number(a.type),requestCode:s,appletsfp:n,env:i})}},loadComponent:function(e){var t=e.type,a=e.requestCode,s=e.appletsfp,n=e.env,i=this.data.helpUrl,o=this.data.isPage;switch(c.pv("/component_"+t),t){case 1:this.Image.showImage({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;case 71:this.Slider.showSlider({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;case 130:this.Inference.showInference({requestCode:a,appletsfp:s,isPage:o,helpUrl:i});break;default:this.toHtml(a,n)}},toHtml:function(e,t){var a=["requestCode="+e,"succCallbackKNBFun=mp_call","env="+t];a=a.join("&");var s=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+a;this.setData({showWebview:!0,url:s})},onPostMessage:function(e){var t=e.detail.data,a=t[t.length-1];if(a.requestCode&&a.responseCode)this.successBack(a.requestCode,a.responseCode);else{var s=a.code||"101303",n=a.msg||"小程序验证调用H5页面验证失败";this.failBack(s,n)}},failBack:function(e,t){var s=this;a.showToast({icon:"none",title:t,content:t,complete:function(){s.triggerEvent?s.triggerEvent("yodaevent",{status:i.callStatus.FAIL,code:e,msg:t},{bubbles:!0,composed:!0}):s.props.onYodaevent({status:i.callStatus.FAIL,code:e,msg:t})}})},successBack:function(e,t){this.triggerEvent?this.triggerEvent("yodaevent",{status:i.callStatus.SUCCESS,requestCode:e,responseCode:t},{bubbles:!0,composed:!0}):this.props.onYodaevent({status:i.callStatus.SUCCESS,requestCode:e,responseCode:t})},yodaCallEvent:function(e){var t=e.detail||e,a=t.status;1===a&&this.verifyOk(t),0===a&&this.verifyFail(t)},verifyOk:function(e){var t=e.nextVerifyMethodId;if(t)this.nextVerify(t);else{var a=e.requestCode,s=e.responseCode;this.successBack(a,s)}},verifyFail:function(e){var t=e.code,a=e.msg,s=e.requestCode;s?this.nextPage(s):this.failBack(t,a)},nextPage:function(e){var t=this.data,a=t.appletsfp,s=t.isPage,n=t.env;s?p.nextPMVerify(e):this.fetchPageData(e,a,n)},nextVerify:function(e){var t=this.data,a=t.requestCode,s=t.appletsfp,n=t.isPage,i=t.listIndex,o=t.env;n?p.nextVerify(i,e):this.loadComponent({type:Number(e),requestCode:a,appletsfp:s,env:o})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/176e.js'});require("youxuan-sub-3/176e.js");