$gwx14_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_71 || [];
function gz$gwx14_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_71=true;
var x=['./lancer-async/components/user-portrait-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_71_1()
var x5V=_v()
_(r,x5V)
var o6V=function(c8V,f7V,h9V,gg){
var cAW=_n('base-components')
_rz(z,cAW,'tree',2,c8V,f7V,gg)
_(h9V,cAW)
return h9V
}
x5V.wxXCkey=4
_2z(z,0,o6V,e,s,gg,x5V,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/user-portrait-container/index.wxml'] = [$gwx14_XC_71, './lancer-async/components/user-portrait-container/index.wxml'];else __wxAppCode__['lancer-async/components/user-portrait-container/index.wxml'] = $gwx14_XC_71( './lancer-async/components/user-portrait-container/index.wxml' );
	;__wxRoute = "lancer-async/components/user-portrait-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/user-portrait-container/index.js";define("lancer-async/components/user-portrait-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{tree:Array,lancer:Object},data:{elements:[]},attached:function(){},ready:function(){this.init()},methods:{init:function(){var i=this;return n(e().mark((function n(){var u,a,o,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return u=i.data.tree,a=(u||[]).map((function(e,t){var n=e||{},i=n.slots,u=n.props,a=(i&&i[0]||{}).children,o=void 0===a?[]:a;return r(r({},u),{},{children:o,elementIdx:t})})),o=a.filter((function(e){return i.judgeLoginState(e)})),e.next=5,i.judgeHitRule(a);case 5:s=e.sent,(a=[].concat(t(o),t(s))).sort((function(e,t){return e.elementIdx-t.elementIdx})),c=[],a=a.filter((function(e){var t=e.elementIdx;return!c.includes(t)&&(c.push(t),!0)})),i.setData({elements:a});case 11:case"end":return e.stop()}}),n)})))()},judgeLoginState:function(e){var t=getApp().globalData,r=t.userId,n=t.token,i=e||{},u=i.id,a=i.mock,o=i.userRuleType,s=this.data.lancer,c=(s&&s.getPageInfo()||{}).pageId;if(n&&r){if("haslogin"===o)return!0}else if(0===u&&"hit"===o||"unlogin"===o)return!0;return!(!a||!c||!c.includes("preview")&&!c.includes("test"))},judgeHitRule:function(e){return new Promise((function(t){var r=[],n=[];if(e.forEach((function(e){var t=e||{},i=t.id,u=t.userRuleType;"hit"===u?r.push(i):"unhit"===u&&n.push(e)})),r.length>0){var u=getApp().globalData,a=u.uuid,o=u.token,s=u.userId,c=!1;i.request({url:"https://ihotel.meituan.com/topcube/api/toc/userprofile/judgeUserConditionWithGroup",data:JSON.stringify({uuid:a,contextIds:r,mtUserId:s,sourceType:"MEI_TUAN",mini_program_token:o}),method:"POST",success:function(r){var i=(r&&r.data||{}).data;if(i){var u=[];if(Object.keys(i).map((function(t){var r=i[t];r.pass&&(c=!0,e.forEach((function(e){Number(e.id)!==Number(t)||0!==e.group&&r.groupNo!==e.group||(e.status=i[t],u.push(e))})))})),u.length>0)return void t(u);if(!c)return void t(n);t([])}else t(n)},fail:function(){t(n)}})}}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/user-portrait-container/index.js'});require("lancer-async/components/user-portrait-container/index.js");