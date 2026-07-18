$gwx_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_108 || [];
function gz$gwx_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'select__content'])
Z([[6],[[7],[3,'item']],[3,'default']])
Z([[6],[[7],[3,'item']],[3,'unUsableReason']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_108=true;
var x=['./pages/show/components/realname/realname-select.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_108_1()
var o8KB=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var l9KB=_v()
_(o8KB,l9KB)
if(_oz(z,2,e,s,gg)){l9KB.wxVkey=1
var a0KB=_v()
_(l9KB,a0KB)
var tALB=function(bCLB,eBLB,oDLB,gg){
var oFLB=_n('view')
_rz(z,oFLB,'class',5,bCLB,eBLB,gg)
var fGLB=_v()
_(oFLB,fGLB)
if(_oz(z,6,bCLB,eBLB,gg)){fGLB.wxVkey=1
}
var cHLB=_v()
_(oFLB,cHLB)
if(_oz(z,7,bCLB,eBLB,gg)){cHLB.wxVkey=1
}
fGLB.wxXCkey=1
cHLB.wxXCkey=1
_(oDLB,oFLB)
return oDLB
}
a0KB.wxXCkey=2
_2z(z,3,tALB,e,s,gg,a0KB,'item','index','id')
}
l9KB.wxXCkey=1
_(r,o8KB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/realname/realname-select.wxml'] = [$gwx_XC_108, './pages/show/components/realname/realname-select.wxml'];else __wxAppCode__['pages/show/components/realname/realname-select.wxml'] = $gwx_XC_108( './pages/show/components/realname/realname-select.wxml' );
	;__wxRoute = "pages/show/components/realname/realname-select";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/realname/realname-select.js";define("pages/show/components/realname/realname-select.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../../../scripts/store"),i={1:"未成年人需要人脸认证",2:"非身份证需要人脸认证",3:"中国护照不可用"};Component({properties:{maxCheckNumber:{type:Number,default:10},projectId:{type:String,default:""}},attached:function(){this.onGetRealName()},pageLifetimes:{show:function(){this.onGetRealName()}},data:{count:"",list:[],selectedList:[],maxAddrCount:10,unUsableReasonMap:i},methods:{onSubmit:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function n(a,s){try{var r=t[a](s),o=r.value}catch(e){return void i(e)}if(!r.done)return Promise.resolve(o).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(o)}("next")}))}}(regeneratorRuntime.mark((function e(){var i,n,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,n=i.selectedList,a=i.maxCheckNumber,!(n.length>a)){e.next=4;break}return wx.showToast({title:"最多可预选 "+a+" 个实名信息",icon:"none"}),e.abrupt("return");case 4:t.triggerEvent("on-selectRealname",{selectedList:n,modelVisible:!1});case 5:case"end":return e.stop()}}),e,t)})))()},onAddTap:function(e){this.data.list.length>=this.data.maxAddrCount?wx.showToast({title:"最多添加 "+this.data.maxAddrCount+" 个购票人，若需新增，请删除或修改",icon:"none"}):this.showBuyerEdit()},onEditTap:function(e){var t=e.currentTarget.dataset.index;this.showBuyerEdit(this.data.list[t])},showBuyerEdit:function(e){var i=(e||{}).id;i?t.set("_realname_edit_info",e):t.set("_realname_edit_info",null),wx.navigateTo({url:"/pages/showsubs/general-info/realname?id="+(i||"")})},onDelTap:function(t){var i=this,n=t.currentTarget.dataset.index,a=this.data.list[n];return e.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此用户？",cancelText:"取消",confirmText:"确定"}).then((function(t){t.confirm&&e.request().config("loading",1).post("/myshow/ajax/tx/realName/deleteRealNameUser").host("showApi").query({id:a.id}).end().then((function(e){return e.body})).then((function(e){var t=(e.data,e.code),n=e.msg;200!==t?(i.setData({errorTips:n}),setTimeout((function(){return i.setData({errorTips:!1})}),3e3)):(i.setData({list:i.data.list.filter((function(e){return e.id!==a.id}))}),i.isSelected(a.id)&&i.setData({selectedList:i.data.selectedList.filter((function(e){return e.id!==a.id}))}),i.triggerEvent("on-selectRealname",{selectedList:i.data.selectedList,modelVisible:!0}))}))}))},isSelected:function(e){return!!this.data.selectedList.find((function(t){return t.id===e}))},onGetRealName:function(){var t=this;e.request().config("loading",1).get("/myshow/ajax/tx/realName/allRealNameUserList").host("showApi").query({projectId:this.data.projectId,needPrefillInfo:!0,userId:e.$user.id,userType:e.$user.type}).end().then((function(e){return e.body})).then((function(i){if(403===i.code&&e.login(),200===i.code&&i.data){var n=i.data,a=t.data.selectedList.slice(0);n=n.map((function(e){return 0===t.data.selectedList.length?e.prefill&&(e.isSelected=!0,a.push(e)):e.isSelected=a.some((function(t){return t.id===e.id})),e.originStatus=e.status,e.idTypeName.length>4&&(e.idTypeShowName=e.idTypeName.slice(0,4)+"..."),e})),t.setData({list:n,selectedList:a})}else wx.showToast({title:i.msg,icon:"none"})})).catch((function(e){}))},onAddrTap:function(e){var t=this.data.list[e.target.dataset.index];t.status?(this.isSelected(t.id)?(t.isSelected=!1,this.setData({selectedList:this.data.selectedList.filter((function(e){return e.id!==t.id}))})):this.data.selectedList.length>=this.data.maxCheckNumber?wx.showToast({title:"最多可预选 "+this.data.maxCheckNumber+" 个实名信息",icon:"none"}):(t.isSelected=!0,this.setData({selectedList:this.data.selectedList.concat(t)})),this.setData({list:this.data.list})):t.unUsableReason?wx.showToast({title:i[t.unUsableReason]+"，点击编辑",icon:"none"}):wx.showToast({title:"该项目暂不支持此证件类型~",icon:"none"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/realname/realname-select.js'});require("pages/show/components/realname/realname-select.js");