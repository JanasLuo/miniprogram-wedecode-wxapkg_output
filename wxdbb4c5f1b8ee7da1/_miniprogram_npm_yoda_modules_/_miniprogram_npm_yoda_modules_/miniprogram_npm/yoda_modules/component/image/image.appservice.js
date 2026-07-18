$gwx54_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_0 || [];
function gz$gwx54_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_0=true;
var x=['./miniprogram_npm/yoda_modules/component/image/image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_0_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['miniprogram_npm/yoda_modules/component/image/image.wxml'] = [$gwx54_XC_0, './miniprogram_npm/yoda_modules/component/image/image.wxml'];else __wxAppCode__['miniprogram_npm/yoda_modules/component/image/image.wxml'] = $gwx54_XC_0( './miniprogram_npm/yoda_modules/component/image/image.wxml' );
	;__wxRoute = "miniprogram_npm/yoda_modules/component/image/image";__wxRouteBegin = true;__wxAppCurrentFile__="miniprogram_npm/yoda_modules/component/image/image.js";define("miniprogram_npm/yoda_modules/component/image/image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("./imageAPI"),a=(e=t)&&e.__esModule?e:{default:e},i=require("./../../utils/union"),n=void 0;Component({options:{multipleSlots:!1},properties:{title:{type:String,value:"请输入图片中的内容"},placeholder:{type:String,value:"请输入验证码"},verifyText:{type:String,value:"验证"}},props:{title:"请输入图片中的内容",placeholder:"请输入验证码",verifyText:"验证",imageevent:function(e){console.log(e)}},externalClasses:["yoda-class-bg","yoda-class-input","yoda-class-btn"],data:{isShow:"none",isShowHelp:"none",imgsrc:"",placeholder:"",value:"",fp:"",timestamp:0},methods:{hideImage:function(){this.setData({isShow:"none"})},showImage:function(e){var t=this,s=e.requestCode,o=e.appletsfp,p=e.isPage,l=e.helpUrl;i.fenvp.e(),n=new a.default,o&&this.setData({appletsfp:o});var r=getApp().globalData.yoda_component_data;this.initData({requestCode:s,appletsfp:o,data:r,isPage:p,helpUrl:l});var u=!!wx.mtShare;("undefined"!=typeof mmp||u)&&wx.getRiskControlFingerprint({success:function(e){var a=e.fingerprint;t.setData({fp:a})}})},initData:function(e){var t=e.requestCode,a=e.appletsfp,i=e.data,n=e.isPage,s=e.helpUrl;this.setData({data:i,requestCode:t,imgsrc:getApp().globalData.yodaUrl+"/v2/captcha?request_code="+t+"&action="+i.action+"&captchaHash="+Number(new Date),opacity:.5,plain:!0,isShow:"block",timestamp:i.timestamp,appletsfp:a,isPage:n,helpUrl:s})},bindImgVerify:function(){n.bindImgVerify(this.data,this)},bingUpdateImg:function(){n.changeImage(this)},bindImgCodeInput:function(e){var t=e.detail.value;n.bindImgCodeInput(t,this)},bindblurCode:function(e){this.bindImgCodeInput(e)},bingimgClose:function(){this.setData({isShow:"none",value:""}),this.triggerEvent?this.triggerEvent("imageevent",{status:0,code:"10204",msg:"主动关闭图片验证"},{bubbles:!0,composed:!0}):this.props.imageevent({status:0,code:"10204",msg:"主动关闭图片验证"})},bindimgHelp:function(){var e=this.data,t=e.requestCode,a=e.helpUrl,i="../../modules/index/public?type=help&requestCode="+t;a&&(i=a+"?type=help&requestCode="+t),wx.navigateTo({url:i})},changeVerify:function(){n.changeVerify()}}})}();
},{isPage:false,isComponent:true,currentFile:'miniprogram_npm/yoda_modules/component/image/image.js'});require("miniprogram_npm/yoda_modules/component/image/image.js");