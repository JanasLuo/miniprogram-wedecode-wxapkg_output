$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./package/component/introduce-four/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/introduce-four/index.wxml'] = [$gwx5_XC_1, './package/component/introduce-four/index.wxml'];else __wxAppCode__['package/component/introduce-four/index.wxml'] = $gwx5_XC_1( './package/component/introduce-four/index.wxml' );
	;__wxRoute = "package/component/introduce-four/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/introduce-four/index.js";define("package/component/introduce-four/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isSwitch:{type:Boolean,value:!1},introduceType:{type:String,value:""}},data:{currentIndex:0,sellcarIntroduce:[{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_order_icon.png?v=1",text:"登记信息"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_telthone_icon.png",text:"客服致电"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_testing_icon.png",text:"免费检测"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/exchange_icon.png",text:"交易过户"}],oldfornewIntroduce:[{imgUrl:"http://www3.autoimg.cn/lightapp/g27/M03/E1/EC/autohomecar__ChsEfF8YDGSAeeYRAAABYwAl3bM082.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M09/07/A5/autohomecar__ChwFlV8YDGSASTK3AAABa4JAx-Y315.png",text:"提交申请"},{imgUrl:"http://www3.autoimg.cn/lightapp/g3/M00/07/A5/autohomecar__ChwFlV8YDGSAJf1lAAACDrbFDcY813.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M0A/E8/59/autohomecar__ChsEm18YDGSAXKMjAAACIH5iCuo568.png",text:"客户回访"},{imgUrl:"http://www3.autoimg.cn/lightapp/g3/M09/E8/59/autohomecar__ChsEm18YDGSALrMdAAACYTMRlVU020.png",activeimg:"http://www3.autoimg.cn/lightapp/g30/M07/1C/65/autohomecar__ChwFlF8YDGSAdTK9AAACnLpNOok344.png",text:"免费检测"},{imgUrl:"http://www3.autoimg.cn/lightapp/g30/M06/E1/CD/autohomecar__ChsEf18YDGSAX33wAAABbBNCfKE883.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M03/FB/5E/autohomecar__ChsEkV8YDGSAPBVMAAABZV-KY3E391.png",text:"补价购车"}]},lifetimes:{attached:function(){this.data.isSwitch||this.setData({currentIndex:-1})}},methods:{handleClick:function(t){var i=t.currentTarget.dataset.index;this.data.isSwitch&&(this.setData({currentIndex:i}),this.triggerEvent("switchTap",i))}}});
},{isPage:false,isComponent:true,currentFile:'package/component/introduce-four/index.js'});require("package/component/introduce-four/index.js");