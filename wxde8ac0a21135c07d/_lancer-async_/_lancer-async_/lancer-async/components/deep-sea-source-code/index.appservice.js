$gwx14_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_21 || [];
function gz$gwx14_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'QRCodeVisible']])
Z([3,'onLongPressQRCode'])
Z([3,'widthFix'])
Z([3,'true'])
Z([[7],[3,'QRCodeUrl']])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_21=true;
var x=['./lancer-async/components/deep-sea-source-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_21_1()
var aZH=_v()
_(r,aZH)
if(_oz(z,0,e,s,gg)){aZH.wxVkey=1
var t1H=_mz(z,'image',['bindlongpress',1,'mode',1,'showMenuByLongpress',2,'src',3,'style',4],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/deep-sea-source-code/index.wxml'] = [$gwx14_XC_21, './lancer-async/components/deep-sea-source-code/index.wxml'];else __wxAppCode__['lancer-async/components/deep-sea-source-code/index.wxml'] = $gwx14_XC_21( './lancer-async/components/deep-sea-source-code/index.wxml' );
	;__wxRoute = "lancer-async/components/deep-sea-source-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/deep-sea-source-code/index.js";define("lancer-async/components/deep-sea-source-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/utils.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r="https://i.meituan.com/deepsea",u="https://p0.meituan.net/travelcube/e12c024cadfd9a4eb586fa26e7a1fa6143199.png@0_0_330_280a",i={cid:"c_group_6ksvaslw",category:"group"};Component({properties:{sourceId:{type:String,value:""},width:{type:Number,value:320},openMock:{type:Boolean,value:!1},mockCityId:{type:String,value:""},lancer:Object},data:{QRCodeUrl:"",QRCodeVisible:!1},attached:function(){this.pureData={},this.getSourceCodeInfo()},detached:function(){},ready:function(){},methods:{getCityId:function(){var e=this;return new Promise((function(t){e.data.openMock&&e.data.mockCityId?t(e.data.mockCityId):(0,o.getLocalCity)().then((function(e){var n=e&&e.id||0;t(n)})).catch((function(n){t(0);var a=e.data||{},r=a.sourceId,u=a.lancer,i=(u&&u.getPageInfo&&u.getPageInfo()||{}).pageId;(0,o.msgReport)({sec_category:"Lancer群渠道码组件获取定位城市失败",content:"渠道码Id: ".concat(r,",页面Id: ").concat(i,",获取用户城市定位报错:").concat(JSON.stringify(n))})}))}))},getSourceCodeInfo:function(){var o=this;return n(e().mark((function n(){var i,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(i=o.data.sourceId)){e.next=9;break}return e.next=4,o.getCityId();case 4:c=e.sent,d=getApp().globalData.unionId,o.pureData.unionid=d,o.pureData.sourceId=i,a.request({url:r+"/api/sourceCode/info",header:{"Content-Type":"application/json"},method:"GET",data:{sourceId:i,cityId:c,unionid:d},mtsi:!0,success:function(e){var n=e&&e.data||{},a=n.code,r=n.data;if(console.log(e),0===a&&r){var c=r.orgId,d=r.corpId,s=r.seedCode,p=r.dimensionId,m=r.groupId,l=r.groupQRCode,f=r.sourceStatus;o.pureData=t(t({},o.pureData),{},{orgId:c,corpId:d,groupId:m,seedCode:s,dimensionId:p}),o.report("PV",{custom:{a_num:p,b_num:i,c_num:m,d_num:s}});var g=l||u;1!==f&&l&&(g="https://p0.meituan.net/travelcube/be116f451f28eac0bc60ba2d5515e29042733.png@0_0_330_280a"),o.setData({QRCodeUrl:g},(function(){l&&o.report("MV",{a_num:p,b_num:i,c_num:m,d_num:s},"b_group_hzrolx9l_mv")}))}else o.setData({QRCodeUrl:u},(function(){o.report("PV",{custom:{a_num:-999,b_num:i,c_num:-999,d_num:-999}})}))},fail:function(){o.setData({QRCodeUrl:u},(function(){o.report("PV",{custom:{a_num:-999,b_num:i,c_num:-999,d_num:-999}})}))},complete:function(){o.setData({QRCodeVisible:!0})}});case 9:case"end":return e.stop()}}),n)})))()},onLongPressQRCode:function(){var e=Date.now(),t=this.pureData,n=t.dimensionId,o=t.groupId,u=t.seedCode,i=t.unionid,c=t.sourceId;a.request({url:r+"/api/sourceCode/scanTime",header:{"Content-Type":"application/json"},method:"POST",data:{sourceId:c,dimensionId:n,groupId:o,seedCode:u,unionId:i,scanTime:e},success:function(){},fail:function(){}}),this.report("MC",{a_num:n,b_num:c,c_num:o,d_num:u},"b_group_1oiei0nr_mc")},report:function(e,n,a){(0,o.lxReport)(t({type:e,valLab:n,bid:a},i))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/deep-sea-source-code/index.js'});require("lancer-async/components/deep-sea-source-code/index.js");