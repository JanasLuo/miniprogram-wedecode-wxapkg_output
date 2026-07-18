$gwx14_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_48 || [];
function gz$gwx14_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'faceConfirmVis']])
Z([[7],[3,'tipVis']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_48=true;
var x=['./pages/showsubs/general-info/face-guide.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_48_1()
var bAO=e_[x[0]].j
var oBO=_v()
_(r,oBO)
if(_oz(z,0,e,s,gg)){oBO.wxVkey=1
}
var xCO=_v()
_(r,xCO)
if(_oz(z,1,e,s,gg)){xCO.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oBO.wxXCkey=1
xCO.wxXCkey=1
bAO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/general-info/face-guide.wxml'] = [$gwx14_XC_48, './pages/showsubs/general-info/face-guide.wxml'];else __wxAppCode__['pages/showsubs/general-info/face-guide.wxml'] = $gwx14_XC_48( './pages/showsubs/general-info/face-guide.wxml' );
	;__wxRoute = "pages/showsubs/general-info/face-guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/general-info/face-guide.js";define("pages/showsubs/general-info/face-guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),i={userName:{reg:/^.{2,50}$/,required:!0,tips:"姓名限制在2-50个中文字符，请重新输入"},idNumber:{identity:{reg:/^(\d{15}|\d{18}|\d{17}(\d|X|x))$/,required:!0,tips:"请填写正确的证件号码"},passport:{reg:/^([a-zA-z]|[0-9]){5,15}$/,required:!0,tips:"请填写正确的证件号码"},macau:{reg:/^([A-Z]\d{6,11}(\d))$/,required:!0,tips:"请填写正确的证件号码"},taiwan:{reg:/^[a-zA-Z0-9]{8,15}$/,required:!0,tips:"亲请填写正确的证件号码"},aliens:{reg:/^9\d{16}[0-9xX]$|^[a-zA-Z]{3}\d{12}$/,required:!0,tips:"请填写正确的证件号码"},hk:{reg:/^(810000|820000|830000)\d{11}[0-9xX]$/,required:!0,tips:"请填写正确的证件号码"}}};e.MoviePage({data:{isChecked:!1,faceConfirmVis:!0,tipVis:!1,userName:"",idNumber:""},onLoad:function(){},closeTipVis:function(){this.setData({tipVis:!1})},judegNfcClose:function(){return new Promise((function(e){var i=wx.getNFCAdapter();i.onDiscovered((function(e){})),i.startDiscovery({success:function(i){e(!1)},fail:function(i){var t=i.errCode;e(!(t&&(!t||13001!==t)))}})}))},changeConfirmVis:function(){var e=this.data.faceConfirmVis;this.setData({faceConfirmVis:!e})},handleBack:function(){wx.reLaunch({url:"/pages/movie/index"})},formSubmit:function(e){var t=this,r=e.detail.value,a=void 0,s=void 0,n=void 0;this.data.idType;try{Object.keys(r).forEach((function(e){switch(e){case"idNumber":a=i[e].identity,s=r[e].trim(),n=a.reg;break;default:a=i[e],s=r[e].trim(),n=a.reg}if((a.required||!a.required&&""!==s)&&!n.test(s))throw new Error(a.tips);if(!t.data.isChecked)throw new Error("请勾选实人认证及身份核验隐私说明")}))}catch(e){return this.toast(e.message),!1}wx.navigateTo({url:"/pages/showsubs/ecard/face-confirm?name="+encodeURIComponent(r.userName)+"&idNumber="+r.idNumber+"&type=live"})},secretTip:function(){e.goto("/pages/webview/webview?url="+encodeURIComponent("https://m.maoyan.com/terms/terms?id=privacy_1709610617584"))},setCheckEvent:function(){var e=this.data.isChecked;this.setData({isChecked:!e})},goConfirm:function(){var e=this.data,i=e.id,t=e.name,r=e.status,a=e.idNumber,s=e.isChecked;if(2!==r&&!s)return this.toast("请勾选实人认证及身份核验隐私说明");this.setData({faceConfirmVis:!1}),wx.navigateTo({url:"/pages/showsubs/ecard/face-confirm?id="+i+"&name="+encodeURIComponent(t)+"&status="+r+"&idNumber="+a})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/general-info/face-guide.js'});require("pages/showsubs/general-info/face-guide.js");