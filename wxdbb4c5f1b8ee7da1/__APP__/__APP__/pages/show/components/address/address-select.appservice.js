$gwx_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_63 || [];
function gz$gwx_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([3,'addressList.length'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_63=true;
var x=['./pages/show/components/address/address-select.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_63_1()
var fADB=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var cBDB=_v()
_(fADB,cBDB)
if(_oz(z,2,e,s,gg)){cBDB.wxVkey=1
}
cBDB.wxXCkey=1
_(r,fADB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/address/address-select.wxml'] = [$gwx_XC_63, './pages/show/components/address/address-select.wxml'];else __wxAppCode__['pages/show/components/address/address-select.wxml'] = $gwx_XC_63( './pages/show/components/address/address-select.wxml' );
	;__wxRoute = "pages/show/components/address/address-select";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/address/address-select.js";define("pages/show/components/address/address-select.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();Component({properties:{selected:{type:Object,value:{}},projectId:{type:String,default:""}},attached:function(){this.getAddresses()},pageLifetimes:{show:function(){this.getAddresses()}},data:{maxAddrCount:5,addressList:[],selectedAddr:null,isFirstRender:!0},methods:{onSubmit:function(e){var t=this.data.addressList.find((function(e){return e.isChecked}));this.triggerEvent("submit",t),this.triggerEvent("on-selectAddr",{selectedAddress:t,modelVisible:!1})},onAddTap:function(e){this.data.addressList.length>=this.data.maxAddrCount?wx.showToast({title:"最多添加 5 个地址，若需新增，请删除或修改",icon:"none"}):this.triggerEvent("addressAdd")},onEditTap:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("addressEdit",this.data.addressList[t])},onDelTap:function(t){var d=this,s=t.currentTarget.dataset.index,i=this.data.addressList[s];return e.wx2promiseify(wx.showModal,{title:"提示",content:"确定删除此地址？",cancelText:"取消",confirmText:"确定"}).then((function(t){t.confirm&&e.request().config("loading",1).post("/myshow/ajax/tx/address/deleteAddress").host("showApi").query({recipientAddressId:i.recipientAddressId}).end().then((function(e){return e.body})).then((function(e){var t=(e.data,e.code),r=e.msg;200!==t?(d.setData({errorTips:r}),setTimeout((function(){return d.setData({errorTips:!1})}),3e3)):(d.data.addressList.splice(s,1),d.data.selectedAddr&&i.recipientAddressId===d.data.selectedAddr.recipientAddressId&&d.setData({selectedAddr:null}),d.setData({addressList:d.data.addressList}),d.triggerEvent("addressDel",i),d.triggerEvent("on-selectAddr",{modelVisible:!0,selectedAddress:d.data.selectedAddr}))})).catch((function(e){}))}))},getAddresses:function(){var t=this;e.request().config("loading",1).get("/myshow/ajax/tx/V2/address/allAddressList").host("showApi").query({projectId:this.data.projectId,needPrefillInfo:!0,token:e.$user.token,userId:e.$user.id,userType:e.$user.type,sellChannel:7}).end().then((function(e){return e.body})).then((function(t){return 403===t.code&&e.login(),t.data})).then((function(d){var s=t.data.selectedAddr;d=d.map((function(e){return e.recipientNameDisplay=e.recipientName.length>10?e.recipientName.slice(0,10)+"...":e.recipientName,s?e.isChecked=s.recipientAddressId===e.recipientAddressId:(t.data.selected&&t.data.selected.recipientAddressId===e.recipientAddressId&&(e.isChecked=!0,s=e),e.prefill&&(e.isChecked=!0,s=e)),e}));var i=t.data.selected||e.get("address")||d.find((function(e){return e.isDefault}))||d[0];t.setData({addressList:d.slice(0,t.data.maxAddrCount),defaultAddress:i,isFirstRender:!1,selectedAddr:s})})).catch((function(e){}))},onAddrTap:function(e){var t=this.data.addressList[e.target.dataset.index];t.isChecked?(t.isChecked=!1,this.setData({addressList:this.data.addressList,selectedAddr:null})):(this.data.addressList.some((function(e){return e.isChecked}))&&(this.data.addressList=this.data.addressList.map((function(e){return e.isChecked=!1,e}))),t.isChecked=!0,this.setData({addressList:this.data.addressList,selectedAddr:t}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/address/address-select.js'});require("pages/show/components/address/address-select.js");