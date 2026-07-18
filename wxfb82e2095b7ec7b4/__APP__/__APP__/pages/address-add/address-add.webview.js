$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-index'])
Z([3,'my-info'])
Z([3,'my-info-title'])
Z([3,'收货人'])
Z([3,'setName'])
Z([3,'my-info-input'])
Z([3,'请输入收货人姓名'])
Z([3,'color:#DADADA;'])
Z([[7],[3,'nameInput']])
Z(z[1])
Z(z[2])
Z([3,'手机号码'])
Z([3,'setPhone'])
Z(z[5])
Z([3,'请输入收货人手机号'])
Z(z[7])
Z([3,'number'])
Z([[7],[3,'phoneInput']])
Z(z[1])
Z(z[2])
Z([3,'所在地区'])
Z([1,false])
Z([3,'showPop'])
Z([3,'margin-left:16rpx;padding:0;background-color:#f8f8f8;font-size:24rpx;color:#00ff00;'])
Z([[7],[3,'showArea']])
Z([3,'请选择省市区县、乡镇等'])
Z(z[7])
Z(z[1])
Z(z[2])
Z([3,'详细地址'])
Z([3,'setAddress'])
Z(z[5])
Z([3,'请输入街道、楼牌号等'])
Z(z[7])
Z([[7],[3,'addressInput']])
Z([3,'my-info-mo'])
Z(z[2])
Z([3,'设为默认地址'])
Z([3,'onChange'])
Z([3,'footer'])
Z([[7],[3,'switch']])
Z([[2,'=='],[[7],[3,'pageType']],[1,'edit']])
Z([3,'delete'])
Z([3,'remake-button-add'])
Z([3,'删除'])
Z(z[41])
Z([3,'editAddress'])
Z([3,'remake-button-save'])
Z([3,'编辑并使用'])
Z([3,'saveAddress'])
Z(z[47])
Z([3,'保存并使用'])
Z([3,'toast'])
Z([3,'popClose'])
Z([3,'height:820rpx;'])
Z([3,'bottom'])
Z([[7],[3,'popShow']])
Z([3,'popChange'])
Z([[7],[3,'columns']])
Z([3,'vanPicker'])
Z([3,'pop-btn'])
Z(z[53])
Z([3,'取消'])
Z([3,'subAddress'])
Z([3,'确定'])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./pages/address-add/address-add.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var hIT=_n('view')
_rz(z,hIT,'class',0,e,s,gg)
var oLT=_n('view')
_rz(z,oLT,'class',1,e,s,gg)
var lMT=_n('view')
_rz(z,lMT,'class',2,e,s,gg)
var aNT=_oz(z,3,e,s,gg)
_(lMT,aNT)
_(oLT,lMT)
var tOT=_mz(z,'input',['bindinput',4,'class',1,'placeholder',2,'placeholderStyle',3,'value',4],[],e,s,gg)
_(oLT,tOT)
_(hIT,oLT)
var ePT=_n('view')
_rz(z,ePT,'class',9,e,s,gg)
var bQT=_n('view')
_rz(z,bQT,'class',10,e,s,gg)
var oRT=_oz(z,11,e,s,gg)
_(bQT,oRT)
_(ePT,bQT)
var xST=_mz(z,'input',['bindinput',12,'class',1,'placeholder',2,'placeholderStyle',3,'type',4,'value',5],[],e,s,gg)
_(ePT,xST)
_(hIT,ePT)
var oTT=_n('view')
_rz(z,oTT,'class',18,e,s,gg)
var fUT=_n('view')
_rz(z,fUT,'class',19,e,s,gg)
var cVT=_oz(z,20,e,s,gg)
_(fUT,cVT)
_(oTT,fUT)
var hWT=_mz(z,'van-field',['clickable',-1,'readonly',-1,'border',21,'catchtap',1,'customStyle',2,'value',3,'placeholder',4,'placeholderStyle',5],[],e,s,gg)
hWT.rawAttr={"model:value":"{{ showArea }}",};_(oTT,hWT)
_(hIT,oTT)
var oXT=_n('view')
_rz(z,oXT,'class',27,e,s,gg)
var cYT=_n('view')
_rz(z,cYT,'class',28,e,s,gg)
var oZT=_oz(z,29,e,s,gg)
_(cYT,oZT)
_(oXT,cYT)
var l1T=_mz(z,'input',['bindinput',30,'class',1,'placeholder',2,'placeholderStyle',3,'value',4],[],e,s,gg)
_(oXT,l1T)
_(hIT,oXT)
var a2T=_n('view')
_rz(z,a2T,'class',35,e,s,gg)
var t3T=_n('view')
_rz(z,t3T,'class',36,e,s,gg)
var e4T=_oz(z,37,e,s,gg)
_(t3T,e4T)
_(a2T,t3T)
var b5T=_mz(z,'i-switch',['bind:change',38,'slot',1,'value',2],[],e,s,gg)
_(a2T,b5T)
_(hIT,a2T)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,41,e,s,gg)){oJT.wxVkey=1
var o6T=_mz(z,'button',['catchtap',42,'class',1],[],e,s,gg)
var x7T=_oz(z,44,e,s,gg)
_(o6T,x7T)
_(oJT,o6T)
}
var cKT=_v()
_(hIT,cKT)
if(_oz(z,45,e,s,gg)){cKT.wxVkey=1
var o8T=_mz(z,'button',['catchtap',46,'class',1],[],e,s,gg)
var f9T=_oz(z,48,e,s,gg)
_(o8T,f9T)
_(cKT,o8T)
}
else{cKT.wxVkey=2
var c0T=_mz(z,'button',['catchtap',49,'class',1],[],e,s,gg)
var hAU=_oz(z,51,e,s,gg)
_(c0T,hAU)
_(cKT,c0T)
}
oJT.wxXCkey=1
cKT.wxXCkey=1
_(r,hIT)
var oBU=_n('i-toast')
_rz(z,oBU,'id',52,e,s,gg)
_(r,oBU)
var cCU=_mz(z,'van-popup',['bind:close',53,'customStyle',1,'position',2,'show',3],[],e,s,gg)
var oDU=_mz(z,'van-picker',['bind:change',57,'columns',1,'id',2],[],e,s,gg)
_(cCU,oDU)
var lEU=_n('view')
_rz(z,lEU,'class',60,e,s,gg)
var aFU=_n('view')
_rz(z,aFU,'catchtap',61,e,s,gg)
var tGU=_oz(z,62,e,s,gg)
_(aFU,tGU)
_(lEU,aFU)
var eHU=_n('view')
_rz(z,eHU,'catchtap',63,e,s,gg)
var bIU=_oz(z,64,e,s,gg)
_(eHU,bIU)
_(lEU,eHU)
_(cCU,lEU)
_(r,cCU)
var oJU=_n('van-toast')
_rz(z,oJU,'id',65,e,s,gg)
_(r,oJU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/address-add/address-add.wxml'] = [$gwx_XC_52, './pages/address-add/address-add.wxml'];else __wxAppCode__['pages/address-add/address-add.wxml'] = $gwx_XC_52( './pages/address-add/address-add.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/address-add/address-add.wxss'] = setCssToHead([".",[1],"address-index{background:#f8f8f8;height:100%;position:relative;width:100%}\n.",[1],"my-info{-webkit-justify-content:flex-start;justify-content:flex-start;margin-left:",[0,32],"}\n.",[1],"my-info,.",[1],"my-info-mo{-webkit-align-items:center;align-items:center;border-bottom:1px solid #e4e4e4;color:grey;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,24],";height:",[0,112],";padding-right:",[0,32],"}\n.",[1],"my-info-mo{-webkit-justify-content:space-between;justify-content:space-between;padding-left:",[0,32],"}\n.",[1],"my-info-title{width:",[0,144],"}\n.",[1],"my-info-input{-webkit-flex:1;flex:1;font-size:",[0,24],";height:",[0,112],";line-height:",[0,112],";margin-left:",[0,16],"}\n.",[1],"remake-button-add{bottom:",[0,144],"}\n.",[1],"remake-button-add,.",[1],"remake-button-save{background:linear-gradient(90deg,#ffd2b4,#e6a082);border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";left:",[0,32],";line-height:",[0,80],";margin-top:",[0,32],";opacity:1;position:absolute;width:",[0,690],"}\n.",[1],"remake-button-save{bottom:",[0,32],"}\n.",[1],"my-info-pick{-webkit-flex:1;flex:1;height:",[0,112],";margin-left:",[0,16],"}\n.",[1],"picker{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,112],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,112],";width:100%}\n.",[1],"picker-none{color:#dadada}\n.",[1],"van-field__input,.",[1],"van-field__page--textarea{color:grey!important}\n.",[1],"pop-btn{bottom:",[0,70],";height:",[0,40],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,110],";position:absolute;width:",[0,750],"}\n.",[1],"pop-btn,.",[1],"pop-btn wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"pop-btn wx-view{border-radius:",[0,4],";height:",[0,80],";-webkit-justify-content:center;justify-content:center;width:",[0,250],"}\n.",[1],"pop-btn wx-view:first-child{background-color:#f0f0f0;color:#07c160}\n.",[1],"pop-btn wx-view:last-child{background-color:#07c160;color:#f0f0f0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/address-add/address-add.wxss:1:1786)",{path:"./pages/address-add/address-add.wxss"});
}