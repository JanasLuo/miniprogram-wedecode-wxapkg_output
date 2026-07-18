$gwx_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_61 || [];
function gz$gwx_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onFormSubmit'])
Z([3,'form'])
Z([3,'form__line form__name'])
Z([3,'form__label'])
Z([3,'收货人姓名'])
Z([3,'onNameInput'])
Z([3,'form__input'])
Z([3,'next'])
Z([1,50])
Z([3,'recipientName'])
Z([3,'请填写收货人姓名'])
Z([3,'form__placeholder'])
Z([3,'text'])
Z([[6],[[7],[3,'info']],[3,'recipientName']])
Z([3,'form__line form__phone'])
Z(z[3])
Z([3,'手机号'])
Z([3,'onTelInput'])
Z(z[6])
Z(z[7])
Z([3,'11'])
Z([3,'recipientMobileNo'])
Z([3,'请填写收货人电话'])
Z(z[11])
Z([3,'number'])
Z([[6],[[7],[3,'info']],[3,'recipientMobileNo']])
Z([3,'form__line form__locality'])
Z(z[3])
Z([3,'省市'])
Z([3,'onLocalityTap'])
Z([a,[3,'form__input form__arrow '],[[2,'?:'],[[7],[3,'regionText']],[1,''],[1,'mock_placeholder_color']]])
Z([a,[[2,'||'],[[7],[3,'regionText']],[1,'请点击选择省市']]])
Z(z[26])
Z(z[3])
Z([3,'地址'])
Z([3,'onAddressTap'])
Z([a,z[30][1],[[2,'?:'],[[6],[[7],[3,'poiSelected']],[3,'poiName']],[1,''],[1,'mock_placeholder_color']]])
Z([a,[[2,'||'],[[6],[[7],[3,'poiSelected']],[3,'poiName']],[1,'请点击选择地址']]])
Z([3,'form__line form__addr'])
Z(z[3])
Z([3,'门牌号'])
Z([3,'onAddressInput'])
Z(z[6])
Z(z[7])
Z([1,30])
Z([3,'houseNumber'])
Z([3,'道路、门牌号、小区、楼栋号、单元室等'])
Z(z[11])
Z(z[12])
Z([[6],[[7],[3,'poiSelected']],[3,'houseNumber']])
Z([3,'form__makedefault form__line'])
Z(z[3])
Z([3,'设为默认邮寄地址'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'info']],[3,'isDefault']]]])
Z([3,'#FC9927'])
Z([3,'isDefault'])
Z([a,[3,'form__submit '],[[2,'?:'],[[6],[[7],[3,'input']],[3,'submitable']],[1,''],[1,'form__submit--disabled']]])
Z([3,'submit'])
Z([3,'确定'])
Z([[7],[3,'isShowRegionPicker']])
Z([3,'picker'])
Z([3,'picker__btngroup'])
Z([3,'onPickerCancelTap'])
Z([3,'picker__cancel picker__btn'])
Z([3,'取消'])
Z([3,'onPickerConfirmTap'])
Z([3,'picker__confirm picker__btn'])
Z(z[58])
Z([3,'onRegionTap'])
Z([3,'picker__view'])
Z([3,'picker__indicator'])
Z([3,'picker__mask'])
Z([[7],[3,'picker']])
Z([[7],[3,'provinceList']])
Z([3,'value'])
Z([3,'picker__item'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[7],[3,'cityList']])
Z(z[74])
Z(z[75])
Z([a,z[76][1]])
Z([[7],[3,'isShowPoiPicker']])
Z([3,'poi-picker'])
Z([3,'closePoiselect'])
Z([3,'setSelectAddress'])
Z([[7],[3,'selectedCityName']])
Z([[7],[3,'hasMarginTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_61=true;
var x=['./pages/show/components/address/address-edit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_61_1()
var oNQC=_n('view')
var hQQC=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var oRQC=_n('view')
_rz(z,oRQC,'class',2,e,s,gg)
var cSQC=_n('text')
_rz(z,cSQC,'class',3,e,s,gg)
var oTQC=_oz(z,4,e,s,gg)
_(cSQC,oTQC)
_(oRQC,cSQC)
var lUQC=_mz(z,'input',['bindinput',5,'class',1,'confirmType',2,'maxlength',3,'name',4,'placeholder',5,'placeholderClass',6,'type',7,'value',8],[],e,s,gg)
_(oRQC,lUQC)
_(hQQC,oRQC)
var aVQC=_n('view')
_rz(z,aVQC,'class',14,e,s,gg)
var tWQC=_n('text')
_rz(z,tWQC,'class',15,e,s,gg)
var eXQC=_oz(z,16,e,s,gg)
_(tWQC,eXQC)
_(aVQC,tWQC)
var bYQC=_mz(z,'input',['bindinput',17,'class',1,'confirmType',2,'maxlength',3,'name',4,'placeholder',5,'placeholderClass',6,'type',7,'value',8],[],e,s,gg)
_(aVQC,bYQC)
_(hQQC,aVQC)
var oZQC=_n('view')
_rz(z,oZQC,'class',26,e,s,gg)
var x1QC=_n('text')
_rz(z,x1QC,'class',27,e,s,gg)
var o2QC=_oz(z,28,e,s,gg)
_(x1QC,o2QC)
_(oZQC,x1QC)
var f3QC=_mz(z,'text',['catchtap',29,'class',1],[],e,s,gg)
var c4QC=_oz(z,31,e,s,gg)
_(f3QC,c4QC)
_(oZQC,f3QC)
_(hQQC,oZQC)
var h5QC=_n('view')
_rz(z,h5QC,'class',32,e,s,gg)
var o6QC=_n('text')
_rz(z,o6QC,'class',33,e,s,gg)
var c7QC=_oz(z,34,e,s,gg)
_(o6QC,c7QC)
_(h5QC,o6QC)
var o8QC=_mz(z,'text',['catchtap',35,'class',1],[],e,s,gg)
var l9QC=_oz(z,37,e,s,gg)
_(o8QC,l9QC)
_(h5QC,o8QC)
_(hQQC,h5QC)
var a0QC=_n('view')
_rz(z,a0QC,'class',38,e,s,gg)
var tARC=_n('text')
_rz(z,tARC,'class',39,e,s,gg)
var eBRC=_oz(z,40,e,s,gg)
_(tARC,eBRC)
_(a0QC,tARC)
var bCRC=_mz(z,'input',['bindinput',41,'class',1,'confirmType',2,'maxlength',3,'name',4,'placeholder',5,'placeholderClass',6,'type',7,'value',8],[],e,s,gg)
_(a0QC,bCRC)
_(hQQC,a0QC)
var oDRC=_n('view')
_rz(z,oDRC,'class',50,e,s,gg)
var xERC=_n('text')
_rz(z,xERC,'class',51,e,s,gg)
var oFRC=_oz(z,52,e,s,gg)
_(xERC,oFRC)
_(oDRC,xERC)
var fGRC=_mz(z,'switch',['checked',53,'color',1,'name',2],[],e,s,gg)
_(oDRC,fGRC)
_(hQQC,oDRC)
var cHRC=_mz(z,'button',['class',56,'formType',1],[],e,s,gg)
var hIRC=_oz(z,58,e,s,gg)
_(cHRC,hIRC)
_(hQQC,cHRC)
_(oNQC,hQQC)
var fOQC=_v()
_(oNQC,fOQC)
if(_oz(z,59,e,s,gg)){fOQC.wxVkey=1
var oJRC=_n('view')
_rz(z,oJRC,'class',60,e,s,gg)
var cKRC=_n('view')
_rz(z,cKRC,'class',61,e,s,gg)
var oLRC=_mz(z,'view',['bindtap',62,'class',1],[],e,s,gg)
var lMRC=_oz(z,64,e,s,gg)
_(oLRC,lMRC)
_(cKRC,oLRC)
var aNRC=_mz(z,'view',['bindtap',65,'class',1],[],e,s,gg)
var tORC=_oz(z,67,e,s,gg)
_(aNRC,tORC)
_(cKRC,aNRC)
_(oJRC,cKRC)
var ePRC=_mz(z,'picker-view',['bindchange',68,'class',1,'indicatorClass',2,'maskClass',3,'value',4],[],e,s,gg)
var bQRC=_n('picker-view-column')
var oRRC=_v()
_(bQRC,oRRC)
var xSRC=function(fURC,oTRC,cVRC,gg){
var oXRC=_n('view')
_rz(z,oXRC,'class',75,fURC,oTRC,gg)
var cYRC=_oz(z,76,fURC,oTRC,gg)
_(oXRC,cYRC)
_(cVRC,oXRC)
return cVRC
}
oRRC.wxXCkey=2
_2z(z,73,xSRC,e,s,gg,oRRC,'item','index','value')
_(ePRC,bQRC)
var oZRC=_n('picker-view-column')
var l1RC=_v()
_(oZRC,l1RC)
var a2RC=function(e4RC,t3RC,b5RC,gg){
var x7RC=_n('view')
_rz(z,x7RC,'class',79,e4RC,t3RC,gg)
var o8RC=_oz(z,80,e4RC,t3RC,gg)
_(x7RC,o8RC)
_(b5RC,x7RC)
return b5RC
}
l1RC.wxXCkey=2
_2z(z,77,a2RC,e,s,gg,l1RC,'item','index','value')
_(ePRC,oZRC)
_(oJRC,ePRC)
_(fOQC,oJRC)
}
var cPQC=_v()
_(oNQC,cPQC)
if(_oz(z,81,e,s,gg)){cPQC.wxVkey=1
var f9RC=_n('view')
_rz(z,f9RC,'class',82,e,s,gg)
var c0RC=_mz(z,'poi-select',['bind:close',83,'bind:selectAddress',1,'cityName',2,'hasMarginTop',3],[],e,s,gg)
_(f9RC,c0RC)
_(cPQC,f9RC)
}
fOQC.wxXCkey=1
cPQC.wxXCkey=1
cPQC.wxXCkey=3
_(r,oNQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/address/address-edit.wxml'] = [$gwx_XC_61, './pages/show/components/address/address-edit.wxml'];else __wxAppCode__['pages/show/components/address/address-edit.wxml'] = $gwx_XC_61( './pages/show/components/address/address-edit.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/address/address-edit.wxss'] = setCssToHead([".",[1],"form{z-index:100}\n.",[1],"form__line{background:#fff;border-bottom:",[0,1]," solid #e8e8e8;display:-webkit-flex;display:flex;height:",[0,90],";line-height:",[0,90],";padding:0 ",[0,30],"}\n.",[1],"form__line::last-child{border-bottom:none}\n.",[1],"form__makedefault{border:none;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,20],"}\n.",[1],"form__label{color:#999;font-size:",[0,26],";min-width:",[0,150],"}\n.",[1],"form__input{color:#333;-webkit-flex:1;flex:1;font-size:",[0,26],";height:100%}\n.",[1],"form__arrow{position:relative}\n.",[1],"form__arrow::after{border:solid #979797;border-width:0 ",[0,2]," ",[0,2]," 0;content:\x22\x22;padding:",[0,10],";position:absolute;right:0;top:50%;-webkit-transform:translate(0,-50%) rotate(-45deg);transform:translate(0,-50%) rotate(-45deg)}\n.",[1],"form__placeholder{color:#ccc}\n.",[1],"form__submit{background:#f03d37!important;border-radius:",[0,8],";font-size:",[0,30],";height:",[0,90],";line-height:",[0,90],";margin-top:",[0,100],";width:92%}\n.",[1],"form__submit--disabled{opacity:.4;pointer-events:none}\n.",[1],"picker{bottom:0;height:",[0,440],";position:fixed;width:100%;z-index:105}\n.",[1],"picker__view{background:#fff;height:",[0,400],"}\n.",[1],"picker__btngroup{-webkit-align-items:center;align-items:center;background:#f0f0f0;border-bottom:",[0,1]," solid #bfbebf;border-top:",[0,1]," solid #bfbebf;display:-webkit-flex;display:flex;height:40px;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,30],"}\n.",[1],"picker__btn{height:100%;line-height:",[0,80],";padding:0 ",[0,40],"}\n.",[1],"picker__confirm{color:#0069ff;font-weight:700}\n.",[1],"picker__indicator,.",[1],"picker__item{height:",[0,60],";line-height:",[0,60],"}\n.",[1],"picker__item{font-size:",[0,36],";text-align:center}\n.",[1],"mock_placeholder_color{color:#ccc}\n",],undefined,{path:"./pages/show/components/address/address-edit.wxss"});
}