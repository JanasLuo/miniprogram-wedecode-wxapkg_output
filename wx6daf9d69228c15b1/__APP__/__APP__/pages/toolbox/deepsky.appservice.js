$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2a2a52'])
Z([3,'#1e1e36'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'导星精度计算'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./pages/toolbox/deepsky.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var cUJ=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/deepsky.wxml'] = [$gwx_XC_26, './pages/toolbox/deepsky.wxml'];else __wxAppCode__['pages/toolbox/deepsky.wxml'] = $gwx_XC_26( './pages/toolbox/deepsky.wxml' );
	;__wxRoute = "pages/toolbox/deepsky";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/deepsky.js";define("pages/toolbox/deepsky.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js");Page({data:{brand_ccd:["ZWO","QHY","Player One","索尼","佳能","尼康","通用"],camera_ccd:[],brand_cmos:["ZWO","QHY","Player One"],camera_cmos:[],camera_info_ccd:[],camera_info_cmos:[],b1_index:0,c1_index:0,b2_index:0,c2_index:0,caliber:70,focal_main:420,focal_sub:280,rate:1,viewField:{w:"--",h:"--",d:"--",DMS_w:"--",DMS_h:"--",DMS_d:"--"},RMS:{px:"--",arcsec:"--"},FWHM:{px:"--",arcsec:"--"},equipment:{f:"--",r_main:"--",r_sub:"--"},DMS:!1},tapCalculate:function(){if(""!==this.data.focal_main&&""!==this.data.focal_sub&&""!==this.data.rate&&""!==this.data.caliber){wx.showToast({title:"结果计算中...",icon:"loading",mask:"true",complete:function(){}});var t=Math.PI/180/3600,e=this.data.focal_main*this.data.rate,i=1e3*t*e,n=1e3*t*this.data.focal_sub,c=this.data.camera_info_ccd[this.data.c1_index].pixel/i,o=this.data.camera_info_cmos[this.data.c2_index].pixel/n,s=c/2,d=s/o,l=this.data.caliber,r=e/l,u=1.03*.55/(1e3*l)/t,h=u/c,_=this.data.camera_info_ccd[this.data.c1_index].chipw/e/t/3600,m=this.data.camera_info_ccd[this.data.c1_index].chiph/e/t/3600,f=Math.sqrt(_*_+m*m),x=a.degToDMS(_),b=a.degToDMS(m),D=a.degToDMS(f);this.setData({RMS:{px:d.toFixed(3),arcsec:s.toFixed(3)},FWHM:{px:h.toFixed(3),arcsec:u.toFixed(3)},equipment:{f:r.toFixed(2),r_main:c.toFixed(3),r_sub:o.toFixed(3)},viewField:{w:_.toFixed(3),h:m.toFixed(3),d:f.toFixed(3),DMS_w:x[1]+"°"+x[2]+"′"+x[3].toFixed(1)+"″",DMS_h:b[1]+"°"+b[2]+"′"+b[3].toFixed(1)+"″",DMS_d:D[1]+"°"+D[2]+"′"+D[3].toFixed(1)+"″"}}),wx.hideToast({success:function(a){}})}else wx.showToast({title:"请输入正确数据后重试",icon:"none",duration:2e3})},getCamera_ccd:function(){wx.showToast({title:"加载主CCD机型中...",icon:"loading",mask:"true",complete:function(){}});var a=this,t=[];wx.cloud.callFunction({name:"getcamera",data:{brand:a.data.brand_ccd[a.data.b1_index]},success:function(e){e.result.data.forEach((function(a){t.push(a.camera)})),a.setData({camera_ccd:t,c1_index:0,camera_info_ccd:e.result.data}),wx.hideToast({success:function(a){}})}})},getCamera_cmos:function(){wx.showToast({title:"加载导星CCD机型中...",icon:"loading",mask:"true",complete:function(){}});var a=this,t=[],e=[];wx.cloud.callFunction({name:"getcamera",data:{brand:a.data.brand_cmos[a.data.b2_index]},success:function(i){i.result.data.forEach((function(a){"行星CMOS"!==a.type&&"导星CMOS"!==a.type||(t.push(a.camera),e.push(a))})),a.setData({camera_cmos:t,c2_index:0,camera_info_cmos:e}),wx.hideToast({success:function(a){}})}})},bindPickerChange_b1:function(a){this.setData({b1_index:parseInt(a.detail.value)}),this.getCamera_ccd()},bindPickerChange_b2:function(a){this.setData({b2_index:a.detail.value}),this.getCamera_cmos()},bindPickerChange_c1:function(a){this.setData({c1_index:a.detail.value})},bindPickerChange_c2:function(a){this.setData({c2_index:a.detail.value})},bindFocalInput_main:function(a){a.detail.value>0?this.setData({focal_main:a.detail.value}):this.setData({focal_main:""})},bindFocalInput_sub:function(a){a.detail.value>0?this.setData({focal_sub:a.detail.value}):this.setData({focal_sub:""})},bindCaliberInput:function(a){a.detail.value>0?this.setData({caliber:a.detail.value}):this.setData({caliber:""})},bindRateInput:function(a){a.detail.value>=0?this.setData({rate:a.detail.value}):this.setData({rate:""})},changeUnit:function(a){1==this.data.DMS?this.setData({DMS:!1}):0==this.data.DMS&&this.setData({DMS:!0})},showModal:function(a){console.log(a),"camera"===a.currentTarget.dataset.infor&&this.setData({informationname:"没有您的相机？",informationcontent1:"方法一：可以根据您的相机芯片，找到列表中相同芯片产品，或使用通用里的数据（可能不够精准）。",informationcontent2:"方法二：加入天文通群或通过天文通后台发信息反馈给我。"}),this.setData({modalName:a.currentTarget.dataset.target})},hideModal:function(a){this.setData({modalName:null})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(a){this.getCamera_ccd(),this.getCamera_cmos()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"深空摄影导星精度计算器",desc:"导星精度、星点半宽、视场一键计算",path:"/pages/toolbox/deepsky"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/deepsky.js'});require("pages/toolbox/deepsky.js");