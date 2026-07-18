$gwx54_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_76 || [];
function gz$gwx54_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'orderTaskList']],[[2,'>'],[[6],[[7],[3,'orderTaskList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray14']])
Z([3,'$original.advertId'])
Z([[6],[[7],[3,'item']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_76=true;
var x=['./pages/farm/pages/TaskList/orderTaskListView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_76_1()
var oLS=_v()
_(r,oLS)
if(_oz(z,0,e,s,gg)){oLS.wxVkey=1
var xMS=_v()
_(oLS,xMS)
if(_oz(z,1,e,s,gg)){xMS.wxVkey=1
var oNS=_v()
_(xMS,oNS)
var fOS=function(hQS,cPS,oRS,gg){
var oTS=_v()
_(oRS,oTS)
if(_oz(z,6,hQS,cPS,gg)){oTS.wxVkey=1
}
oTS.wxXCkey=1
return oRS
}
oNS.wxXCkey=2
_2z(z,4,fOS,e,s,gg,oNS,'item','index','$original.advertId')
}
xMS.wxXCkey=1
}
oLS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/TaskList/orderTaskListView.wxml'] = [$gwx54_XC_76, './pages/farm/pages/TaskList/orderTaskListView.wxml'];else __wxAppCode__['pages/farm/pages/TaskList/orderTaskListView.wxml'] = $gwx54_XC_76( './pages/farm/pages/TaskList/orderTaskListView.wxml' );
	;__wxRoute = "pages/farm/pages/TaskList/orderTaskListView";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/TaskList/orderTaskListView.js";define("pages/farm/pages/TaskList/orderTaskListView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":n(t))&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":n(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var o,a,i,s,u=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),p=function e(t,r,n){null===t&&(t=Function.prototype);var o=Object.getOwnPropertyDescriptor(t,r);if(void 0===o){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,r,n)}if("value"in o)return o.value;var i=o.get;return void 0!==i?i.call(n):void 0},c=require("../../npm/@tarojs/taro-weapp/index.js"),d=(function(e){e&&e.__esModule}(c),require("../../npm/@tarojs/redux/index.js")),_=require("../../redux/store/index.js"),l=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../adapters/report.js")),f=require("../../adapters/newReport/index.weapp.js"),v=require("../../libs/common/ImageUrlMap.js"),m=require("../../redux/action/TaskListAction.js");(0,_.getGardenStore)();var y=(o=(0,d.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,orderTaskListInit:e.TaskListReduce.orderTaskListInit}},function(e){return{Do_Order_Task:function(t){e((0,m.doOrderTaskList)(t))},Get_Order_Award:function(t){var r=t.type,n=t.advertId;e((0,m.getAwardOrderTaskList)({type:r,advertId:n}))}}}))((s=i=function(){function n(){var r,o,a;e(this,n);for(var i=arguments.length,s=Array(i),u=0;u<i;u++)s[u]=arguments[u];return(o=a=t(this,(r=n.__proto__||Object.getPrototypeOf(n)).call.apply(r,[this].concat(s)))).$usedState=["loopArray14","orderTaskList","orderTaskListInit","Do_Order_Task","Get_Order_Award","farmImgConfig"],a.anonymousFunc0Map={},a.customComponents=[],t(a,o)}return r(n,c.Component),u(n,[{key:"_constructor",value:function(e){p(n.prototype.__proto__||Object.getPrototypeOf(n.prototype),"_constructor",this).call(this,e),this.$$refs=[]}},{key:"componentDidMount",value:function(){var e=this.props.orderTaskListInit,t=(void 0===e?{}:e).orderTaskList,r=void 0===t?[]:t;if(r&&r.length)for(var n=0;n<r.length;n++){var o=r[n],a=o.type,i=o.jumpLink;(0,f.universalReportClick)({eventId:"Babel_dev_other_expo_DDNC_Task",eventParam:"00600381_"+(3===a?"wrt":"zsth")+"_"+(i||'""'),eid:"W_jdgwxcx_farm_TaskExpo",pageId:"W_jdgwxcx_farm_home",eparam:{tasktype:3===a?"wrt":"zsth",activity_url:i||""}})}}},{key:"doOrderTask",value:function(e,t){e&&this.props.Do_Order_Task(t),3===t.type?l.universalReportClick({ptag:"138695.50.1",eventId:"Babel_dev_other_DDNC_wrt",eventParam:"00600381_0066657790_05601377_1_"+(e?0:2)}):(0,f.universalReportClick)({eventId:"Babel_dev_other_DDNC_Order",eventParam:"00431259_6601339045_03451415_1_"+(e?0:2),eid:"W_jdgwxcx_farm_TaskBuyZsth",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(e?0:4)}})}},{key:"getOrderTaskReward",value:function(e){3===e.type?l.universalReportClick({ptag:"138695.50.1",eventId:"Babel_dev_other_DDNC_wrt",eventParam:"00600381_0066657790_05601377_1_1"}):(0,f.universalReportClick)({eventId:"Babel_dev_other_DDNC_Order",eventParam:"00431259_6601339045_03451415_1_1",eid:"W_jdgwxcx_farm_TaskBuyZsth",pageId:"W_jdgwxcx_farm_home",eparam:{button_state:String(2)}}),this.props.Get_Order_Award({type:e.type,advertId:e.advertId})}},{key:"onClickBtn",value:function(e){var t=0<arguments.length&&void 0!==e?e:{};switch(t.status){case 0:this.doOrderTask(!0,t);break;case 1:this.getOrderTaskReward(t);break;case 2:this.doOrderTask(!1,t)}}},{key:"getStatus",value:function(e){var t=this.props.farmImgConfig;switch(e){case 0:return{img:(0,v.getImgUrl)(t,"taskBtnTodoBg"),text:"去完成"};case 1:return{img:(0,v.getImgUrl)(t,"dutyListBtnBac"),text:"领取"};case 2:return{img:"",text:"已领取"};default:return{img:"",text:""}}}},{key:"_createData",value:function(e,t,r){var n=this;this.__state=e||this.state||{},this.__props=t||this.props||{},this.$prefix;var o=this.__props.orderTaskListInit,a=(void 0===o?{}:o).orderTaskList,i=void 0===a?[]:a,s=i&&0<i.length?i.map(function(e,t){var r=(e={$original:(0,c.internal_get_original)(e)}).$original,o=r.status,a=r.icon,i=r.mainTitle,s=r.subTitle,u=n.getStatus(o),p=u.img,d=u.text,_=d?(0,c.internal_inline_style)({backgroundImage:"url("+p+")"}):null,l="bizzz"+t;return n.anonymousFunc0Map[l]=function(){return n.onClickBtn(e.$original)},{status:o,icon:a,mainTitle:i,subTitle:s,img:p,text:d,$loopState__temp2:_,_$indexKey:l,$original:e.$original}}):[];return Object.assign(this.__state,{loopArray14:s,orderTaskList:i}),this.__state}},{key:"anonymousFunc0",value:function(e){for(var t,r=arguments.length,n=Array(1<r?r-1:0),o=1;o<r;o++)n[o-1]=arguments[o];return this.anonymousFunc0Map[e]&&(t=this.anonymousFunc0Map)[e].apply(t,n)}}]),n}(),i.$$events=["anonymousFunc0"],i.$$componentPath="pages/TaskList/orderTaskListView",a=s))||a;exports.default=y,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(y));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/TaskList/orderTaskListView.js'});require("pages/farm/pages/TaskList/orderTaskListView.js");