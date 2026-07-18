$gwx2_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_10 || [];
function gz$gwx2_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comp-deliver-form'])
Z([3,'form-item'])
Z([3,'label'])
Z([3,'快递单号'])
Z([3,'input-wrapper'])
Z([3,'handleDeliveryCodeFocus'])
Z([3,'handleDeliveryCodeChange'])
Z([3,'code-input'])
Z([3,'请填写'])
Z([3,'code-input-placeholder'])
Z([[7],[3,'currentDeliveryCode']])
Z([3,'handleScan'])
Z([3,'right-icon scan'])
Z([3,'40'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01bWet8f1hfHXPXmCks_!!6000000004304-2-tps-60-60.png'])
Z(z[13])
Z([3,'sep'])
Z(z[1])
Z(z[2])
Z([3,'快递公司'])
Z([3,'handleSelectCompany'])
Z(z[4])
Z([[6],[[7],[3,'currentCompany']],[3,'name']])
Z([3,'value'])
Z([a,[[6],[[7],[3,'currentCompany']],[3,'name']]])
Z([3,'placeholder'])
Z([3,'请选择'])
Z([3,'right-icon'])
Z([3,'20'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01n12bcN1UaA9iU5oC0_!!6000000002533-2-tps-18-30.png'])
Z([3,'12'])
Z([[7],[3,'showOtherCompanyInput']])
Z([3,'handleOtherInputChange'])
Z([3,'other-company-input'])
Z([3,'请输入快递公司名称'])
Z([3,'other-input-placeholder'])
Z([3,'handleDeliveryCompanySelect'])
Z([[7],[3,'showCompanySelect']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_10=true;
var x=['./sub-package-seller/pages/deliver/panels/delivery-form/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_10_1()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var cQG=_n('view')
_rz(z,cQG,'class',1,e,s,gg)
var oRG=_n('view')
_rz(z,oRG,'class',2,e,s,gg)
var lSG=_oz(z,3,e,s,gg)
_(oRG,lSG)
_(cQG,oRG)
var aTG=_n('view')
_rz(z,aTG,'class',4,e,s,gg)
var tUG=_mz(z,'input',['bind:focus',5,'bind:input',1,'class',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
_(aTG,tUG)
var eVG=_mz(z,'fish-image',['catch:tap',11,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(aTG,eVG)
_(cQG,aTG)
_(hOG,cQG)
var bWG=_n('view')
_rz(z,bWG,'class',16,e,s,gg)
_(hOG,bWG)
var oXG=_n('view')
_rz(z,oXG,'class',17,e,s,gg)
var xYG=_n('view')
_rz(z,xYG,'class',18,e,s,gg)
var oZG=_oz(z,19,e,s,gg)
_(xYG,oZG)
_(oXG,xYG)
var f1G=_mz(z,'view',['catch:tap',20,'class',1],[],e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,22,e,s,gg)){c2G.wxVkey=1
var h3G=_n('view')
_rz(z,h3G,'class',23,e,s,gg)
var o4G=_oz(z,24,e,s,gg)
_(h3G,o4G)
_(c2G,h3G)
}
else{c2G.wxVkey=2
var c5G=_n('view')
_rz(z,c5G,'class',25,e,s,gg)
var o6G=_oz(z,26,e,s,gg)
_(c5G,o6G)
_(c2G,c5G)
}
var l7G=_mz(z,'fish-image',['class',27,'height',1,'src',2,'width',3],[],e,s,gg)
_(f1G,l7G)
c2G.wxXCkey=1
_(oXG,f1G)
_(hOG,oXG)
var oPG=_v()
_(hOG,oPG)
if(_oz(z,31,e,s,gg)){oPG.wxVkey=1
var a8G=_mz(z,'input',['bindinput',32,'class',1,'placeholder',2,'placeholderClass',3],[],e,s,gg)
_(oPG,a8G)
}
var t9G=_n('root-portal')
var e0G=_mz(z,'delivery-company-select',['bind:companySelect',36,'visible',1],[],e,s,gg)
_(t9G,e0G)
_(hOG,t9G)
oPG.wxXCkey=1
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/deliver/panels/delivery-form/index.wxml'] = [$gwx2_XC_10, './sub-package-seller/pages/deliver/panels/delivery-form/index.wxml'];else __wxAppCode__['sub-package-seller/pages/deliver/panels/delivery-form/index.wxml'] = $gwx2_XC_10( './sub-package-seller/pages/deliver/panels/delivery-form/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-package-seller/pages/deliver/panels/delivery-form/index.wxss'] = setCssToHead([".",[1],"comp-deliver-form{background-color:#fff;border-radius:",[0,32],";display:flex;flex-direction:column;margin-top:",[0,16],";overflow:hidden;width:",[0,702],"}\n.",[1],"comp-deliver-form .",[1],"form-item{align-items:center;display:flex;height:",[0,112],";justify-content:space-between;padding:0 ",[0,24],"}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"label{color:#1f1f1f;flex-shrink:0;font-size:",[0,32],";font-weight:700}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper{align-items:center;display:flex;flex-grow:1;height:100%;justify-content:flex-end}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"code-input,.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"value{text-align:right;width:",[0,450],"}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"code-input-placeholder,.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"placeholder{color:#ccc;font-size:",[0,28],"}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"right-icon{flex-shrink:0;padding-left:",[0,22],"}\n.",[1],"comp-deliver-form .",[1],"form-item .",[1],"input-wrapper .",[1],"right-icon.",[1],"scan{padding-left:",[0,8],"}\n.",[1],"comp-deliver-form .",[1],"other-company-input{background-color:#fafafa;border-radius:",[0,16],";font-size:",[0,28],";height:",[0,96],";margin:0 ",[0,24]," ",[0,24],";padding:0 ",[0,24],"}\n.",[1],"comp-deliver-form .",[1],"other-company-input .",[1],"other-input-placeholder{color:#ccc;font-size:",[0,28],"}\n.",[1],"comp-deliver-form .",[1],"sep{background:rgba(0,0,0,.05);height:",[0,1],";margin:0 ",[0,24],"}\n",],undefined,{path:"./sub-package-seller/pages/deliver/panels/delivery-form/index.wxss"});
}