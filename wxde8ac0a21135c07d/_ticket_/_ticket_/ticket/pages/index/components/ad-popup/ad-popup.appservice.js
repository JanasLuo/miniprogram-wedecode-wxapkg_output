$gwx78_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_99 || [];
function gz$gwx78_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'onEnter'])
Z([[7],[3,'imgUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'show']],[[2,'!'],[[7],[3,'showCouponNoticePopupVisible']]]],[[2,'!'],[[7],[3,'showActivityPopupVisible']]]])
Z([[7],[3,'to']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_99=true;
var x=['./ticket/pages/index/components/ad-popup/ad-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_99_1()
var xABB=_mz(z,'component-popup',['bind:onClose',0,'bind:onEnter',1,'imgUrl',1,'show',2,'to',3],[],e,s,gg)
_(r,xABB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/index/components/ad-popup/ad-popup.wxml'] = [$gwx78_XC_99, './ticket/pages/index/components/ad-popup/ad-popup.wxml'];else __wxAppCode__['ticket/pages/index/components/ad-popup/ad-popup.wxml'] = $gwx78_XC_99( './ticket/pages/index/components/ad-popup/ad-popup.wxml' );
	;__wxRoute = "ticket/pages/index/components/ad-popup/ad-popup";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/index/components/ad-popup/ad-popup.js";define("ticket/pages/index/components/ad-popup/ad-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=o(require("../../mge")),e=o(require("../../../../controller/index")),a=o(require("../../../../common/tool/storage"));function o(t){return t&&t.__esModule?t:{default:t}}var i=e.default.getInstance().get("source");Component({properties:{dataInfo:{type:Object,value:{}},showCouponNoticePopupVisible:{type:Boolean,value:!0},showActivityPopupVisible:{type:Boolean,value:!0}},data:{show:!1,imgUrl:"",to:"",storageName:"",currentData:[],name:"weChat_dp"===i?"dp_applet_popup":"applet_popup"},attached:function(){this.getCurrentData(this.data.name)},methods:{_exist:function(t){var e=a.default.get("popupDate"),o=!1;if(e){var i=new Date;e===i.getFullYear()+"/"+(i.getMonth()+1)+"/"+i.getDay()&&(o=!0)}return this.data.dataInfo.hasOwnProperty(t)&&this.data.dataInfo[t].length&&!o},getCurrentData:function(e){if(this._exist(e)){var a=this.data.dataInfo&&this.data.dataInfo[e]&&this.data.dataInfo[e][0]||{};this.setData({imgUrl:a.imgUrl&&a.imgUrl[0],to:a.redirectUrl,show:!0}),t.default.mvAdPopup({boothresource_id:a.md,booth_id:a.resourceId,module:0})}else this.setData({show:!1})},onEnter:function(){var e=this.data.dataInfo&&this.data.dataInfo[this.data.name]&&this.data.dataInfo[this.data.name][0]||{};t.default.clickAdPopup(this,{boothresource_id:e.md,booth_id:e.resourceId,module:0});var o=new Date,i=o.getFullYear()+"/"+(o.getMonth()+1)+"/"+o.getDate();a.default.setSync("popupDate",i),this.setData({show:!1},(function(){}))},onClose:function(){t.default.clickAdPopupClose(),this.setData({show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/index/components/ad-popup/ad-popup.js'});require("ticket/pages/index/components/ad-popup/ad-popup.js");