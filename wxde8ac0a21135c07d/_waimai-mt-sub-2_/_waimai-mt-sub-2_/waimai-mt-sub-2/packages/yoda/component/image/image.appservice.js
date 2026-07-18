$gwx67_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_71 || [];
function gz$gwx67_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'imgWrapper yoda_fixed_box'])
Z([3,'bingUpdateImg'])
Z([3,'img'])
Z([3,'scaleToFill'])
Z([[7],[3,'imgsrc']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_71=true;
var x=['./waimai-mt-sub-2/packages/yoda/component/image/image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_71_1()
var tYIB=_n('view')
_rz(z,tYIB,'class',0,e,s,gg)
var b1IB=_mz(z,'image',['bindtap',1,'class',1,'mode',2,'src',3],[],e,s,gg)
_(tYIB,b1IB)
var eZIB=_v()
_(tYIB,eZIB)
if(_oz(z,5,e,s,gg)){eZIB.wxVkey=1
}
eZIB.wxXCkey=1
_(r,tYIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/yoda/component/image/image.wxml'] = [$gwx67_XC_71, './waimai-mt-sub-2/packages/yoda/component/image/image.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/yoda/component/image/image.wxml'] = $gwx67_XC_71( './waimai-mt-sub-2/packages/yoda/component/image/image.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/yoda/component/image/image";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/yoda/component/image/image.js";define("waimai-mt-sub-2/packages/yoda/component/image/image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,a=e.wx,i=e.getApp;var s,n=require("./imageAPI.js"),o=(s=n)&&s.__esModule?s:{default:s},p=require("../../utils/union.js"),r=void 0;t({options:{multipleSlots:!1},properties:{title:{type:String,value:"请输入图片中的内容"},placeholder:{type:String,value:"请输入验证码"},verifyText:{type:String,value:"验证"}},props:{title:"请输入图片中的内容",placeholder:"请输入验证码",verifyText:"验证",imageevent:function(e){}},externalClasses:["yoda-class-bg","yoda-class-input","yoda-class-btn"],data:{isShow:"none",isShowHelp:"none",imgsrc:"",placeholder:"",value:"",fp:"",timestamp:0},methods:{hideImage:function(){this.setData({isShow:"none"})},showImage:function(e){var t=this,s=e.requestCode,n=e.appletsfp,l=e.isPage,d=e.helpUrl;p.fenvp.e(),r=new o.default,n&&this.setData({appletsfp:n});var u=i().globalData.yoda_component_data;this.initData({requestCode:s,appletsfp:n,data:u,isPage:l,helpUrl:d});var g=!!a.mtShare;("undefined"!=typeof mmp||g)&&a.getRiskControlFingerprint({success:function(e){var a=e.fingerprint;t.setData({fp:a})}})},initData:function(e){var t=e.requestCode,a=e.appletsfp,s=e.data,n=e.isPage,o=e.helpUrl;this.setData({data:s,requestCode:t,imgsrc:i().globalData.yodaUrl+"/v2/captcha?request_code="+t+"&action="+s.action+"&captchaHash="+Number(new Date),opacity:.5,plain:!0,isShow:"block",timestamp:s.timestamp,appletsfp:a,isPage:n,helpUrl:o})},bindImgVerify:function(){r.bindImgVerify(this.data,this)},bingUpdateImg:function(){r.changeImage(this)},bindImgCodeInput:function(e){var t=e.detail.value;r.bindImgCodeInput(t,this)},bindblurCode:function(e){this.bindImgCodeInput(e)},bingimgClose:function(){this.setData({isShow:"none",value:""}),this.triggerEvent?this.triggerEvent("imageevent",{status:0,code:"10204",msg:"主动关闭图片验证"},{bubbles:!0,composed:!0}):this.props.imageevent({status:0,code:"10204",msg:"主动关闭图片验证"})},bindimgHelp:function(){var e=this.data,t=e.requestCode,i=e.helpUrl,s="../../modules/index/public?type=help&requestCode="+t;i&&(s=i+"?type=help&requestCode="+t),a.navigateTo({url:s})},changeVerify:function(){r.changeVerify()}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/yoda/component/image/image.js'});require("waimai-mt-sub-2/packages/yoda/component/image/image.js");