$gwx_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_37 || [];
function gz$gwx_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1=[];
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
Z([3,'星空摄影计算'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_37=true;
var x=['./pages/toolbox/starry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_37_1()
var oDM=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,oDM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/starry.wxml'] = [$gwx_XC_37, './pages/toolbox/starry.wxml'];else __wxAppCode__['pages/toolbox/starry.wxml'] = $gwx_XC_37( './pages/toolbox/starry.wxml' );
	;__wxRoute = "pages/toolbox/starry";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/starry.js";define("pages/toolbox/starry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js");Page({data:{brand:["索尼","佳能","尼康","ZWO","QHY","Player One","通用"],camera:[],camera_info:[],accuracy:["极致","标准","宽松"],b_index:0,c_index:0,a_index:1,aperture:2.8,focal:35,dec:0,t_expo:"--",ISO:"--",viewField:{w:"--",h:"--",d:"--",r:"--",DMS_w:"--",DMS_h:"--",DMS_d:"--"},DMS:!1},onLoad:function(t){this.getCamera()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"星空摄影计算器",desc:"星野摄影参数一次搞定",path:"/pages/toolbox/starry"}},tapCalculate:function(){if(""!==this.data.aperture&&""!==this.data.focal&&""!==this.data.dec){wx.showToast({title:"结果计算中...",icon:"loading",mask:"true",complete:function(){}});var a=this.data.aperture,e=this.data.a_index+1,i=this.data.focal,n=this.data.camera_info[this.data.c_index].pixel,o=this.data.camera_info[this.data.c_index].chipw/i/(Math.PI/180/3600)/3600,d=this.data.camera_info[this.data.c_index].chiph/i/(Math.PI/180/3600)/3600,c=Math.sqrt(o*o+d*d),s=n/(Math.PI/180/3600*i*1e3),r=t.degToDMS(o),h=t.degToDMS(d),u=t.degToDMS(c),l=Math.abs(this.data.dec)-c/2;l<0&&(l=0);var f=e*(16.856*a+.0997*i+13.713*n)/(i*Math.cos(2*Math.PI/360*l)),x=Math.pow(a,2)/f*100/Math.pow(2,-9),m=Math.pow(a,2)/f*100/Math.pow(2,-6);this.setData({t_expo:f.toFixed(2),ISO:m.toFixed(0)+"~"+x.toFixed(0),viewField:{w:o.toFixed(3),h:d.toFixed(3),d:c.toFixed(3),r:s.toFixed(3),DMS_w:r[1]+"°"+r[2]+"′"+r[3].toFixed(1)+"″",DMS_h:h[1]+"°"+h[2]+"′"+h[3].toFixed(1)+"″",DMS_d:u[1]+"°"+u[2]+"′"+u[3].toFixed(1)+"″"}}),wx.hideToast({success:function(t){}})}else wx.showToast({title:"请输入正确数据后重试",icon:"none",duration:2e3})},changeUnit:function(t){1==this.data.DMS?this.setData({DMS:!1}):0==this.data.DMS&&this.setData({DMS:!0})},bindPickerChange_a:function(t){this.setData({a_index:parseInt(t.detail.value)})},bindPickerChange_b:function(t){this.setData({b_index:t.detail.value}),this.getCamera()},bindPickerChange_c:function(t){this.setData({c_index:t.detail.value})},getCamera:function(){wx.showToast({title:"加载机型中...",icon:"loading",mask:"true",complete:function(){}});var t=this,a=[];wx.cloud.callFunction({name:"getcamera",data:{brand:t.data.brand[t.data.b_index]},success:function(e){e.result.data.forEach((function(t){a.push(t.camera)})),t.setData({camera:a,c_index:0,camera_info:e.result.data}),wx.hideToast({success:function(t){}})}})},bindApertureInput:function(t){t.detail.value>0?this.setData({aperture:t.detail.value}):this.setData({aperture:""})},bindFocalInput:function(t){t.detail.value>0?this.setData({focal:t.detail.value}):this.setData({focal:""})},bindDecInput:function(t){t.detail.value>=-90&&t.detail.value<=90?this.setData({dec:t.detail.value}):this.setData({dec:0})},showModal:function(t){console.log(t),"camera"===t.currentTarget.dataset.infor&&this.setData({informationname:"没有您的相机？",informationcontent1:"方法一：可以根据您的相机芯片，找到列表中相同芯片产品，或使用通用里的数据（可能不够精准）。",informationcontent2:"方法二：加入天文通群或通过天文通后台发信息反馈给我。"}),"dec"===t.currentTarget.dataset.infor&&this.setData({informationname:"目标赤纬与精度说明",informationcontent1:"目标赤纬：您要拍摄目标的赤纬，将结合视场进行修正，如不知可写0，负数的赤纬填写绝对值。",informationcontent2:"精度：一般选择标准即可，要求绝对质量可选极致，想获得更长曝光时间可选宽松。（宽松也优于300/500法则）。"}),this.setData({modalName:t.currentTarget.dataset.target})},hideModal:function(t){this.setData({modalName:null})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/starry.js'});require("pages/toolbox/starry.js");