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
Z([3,'select__list'])
Z([3,'selectedAddrID'])
Z([[7],[3,'addressList']])
Z([3,'recipientAddressId'])
Z([a,[3,'select__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isDefault']],[1,'select__item--default'],[1,'']]])
Z([3,'onAddrTap'])
Z([a,[3,'select__radio '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'select__radio--checked'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'select__content'])
Z([3,'select__name'])
Z([a,[[6],[[7],[3,'item']],[3,'recipientNameDisplay']]])
Z([3,'select__addr'])
Z([a,[[6],[[7],[3,'item']],[3,'provinceName']],[[6],[[7],[3,'item']],[3,'cityName']],[[6],[[7],[3,'item']],[3,'qqDistrictName']],[[6],[[7],[3,'item']],[3,'poiName']],[[2,'||'],[[6],[[7],[3,'item']],[3,'houseNumber']],[1,'']]])
Z([3,'onEditTap'])
Z([3,'select__edit'])
Z(z[10])
Z([3,'onDelTap'])
Z([3,'select__del'])
Z(z[10])
Z([3,'onAddTap'])
Z([3,'select__add'])
Z([3,'添加邮寄地址'])
Z([3,'select__confirmwrapper'])
Z([a,[3,'select__confirm '],[[2,'?:'],[[2,'!'],[[7],[3,'selectedAddr']]],[1,'select__confirm--disabled'],[1,'']]])
Z([3,'submit'])
Z([3,'确认选择'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_63=true;
var x=['./pages/show/components/address/address-select.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_63_1()
var c5SC=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var o6SC=_v()
_(c5SC,o6SC)
if(_oz(z,2,e,s,gg)){o6SC.wxVkey=1
var l7SC=_mz(z,'radio-group',['class',3,'name',1],[],e,s,gg)
var a8SC=_v()
_(l7SC,a8SC)
var t9SC=function(bATC,e0SC,oBTC,gg){
var oDTC=_n('view')
_rz(z,oDTC,'class',7,bATC,e0SC,gg)
var fETC=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],bATC,e0SC,gg)
_(oDTC,fETC)
var cFTC=_n('view')
_rz(z,cFTC,'class',11,bATC,e0SC,gg)
var hGTC=_n('text')
_rz(z,hGTC,'class',12,bATC,e0SC,gg)
var oHTC=_oz(z,13,bATC,e0SC,gg)
_(hGTC,oHTC)
_(cFTC,hGTC)
var cITC=_n('view')
_rz(z,cITC,'class',14,bATC,e0SC,gg)
var oJTC=_oz(z,15,bATC,e0SC,gg)
_(cITC,oJTC)
_(cFTC,cITC)
_(oDTC,cFTC)
var lKTC=_mz(z,'view',['catchtap',16,'class',1,'data-index',2],[],bATC,e0SC,gg)
_(oDTC,lKTC)
var aLTC=_mz(z,'view',['catchtap',19,'class',1,'data-index',2],[],bATC,e0SC,gg)
_(oDTC,aLTC)
_(oBTC,oDTC)
return oBTC
}
a8SC.wxXCkey=2
_2z(z,5,t9SC,e,s,gg,a8SC,'item','index','recipientAddressId')
_(o6SC,l7SC)
}
var tMTC=_mz(z,'view',['catchtap',22,'class',1],[],e,s,gg)
var eNTC=_oz(z,24,e,s,gg)
_(tMTC,eNTC)
_(c5SC,tMTC)
var bOTC=_n('view')
_rz(z,bOTC,'class',25,e,s,gg)
var oPTC=_mz(z,'button',['class',26,'formType',1],[],e,s,gg)
var xQTC=_oz(z,28,e,s,gg)
_(oPTC,xQTC)
_(bOTC,oPTC)
_(c5SC,bOTC)
o6SC.wxXCkey=1
_(r,c5SC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/address/address-select.wxml'] = [$gwx_XC_63, './pages/show/components/address/address-select.wxml'];else __wxAppCode__['pages/show/components/address/address-select.wxml'] = $gwx_XC_63( './pages/show/components/address/address-select.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/address/address-select.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"select{background:#f5f5f5}\n.",[1],"select__addwrapper{padding:",[0,32]," ",[0,34],"}\n.",[1],"select__addbtn{background:#fff;border:",[0,1]," solid #f03d37;border-radius:",[0,4],";color:#f03d37;font-size:",[0,28],";height:",[0,80],";line-height:",[0,80],";margin:0 auto;text-align:center}\n.",[1],"select__addbtn--disabled{border-color:#ccc;color:#ccc}\n.",[1],"select__plus{font-size:",[0,38],";line-height:",[0,75],"}\n.",[1],"select__reminder{color:#999;font-size:",[0,24],";padding:0 ",[0,100]," ",[0,40],";text-align:center}\n.",[1],"select__list{background:#fff}\n.",[1],"select__item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #eee;display:-webkit-flex;display:flex;height:",[0,128],";padding:",[0,20]," ",[0,30],";position:relative}\n.",[1],"select__item::last-child{border-bottom:none}\n.",[1],"select__item--default .",[1],"select__name::after{background:url(https://s0.pipi.cn/wxapp/images/show/address/default.png)no-repeat 50%;background-size:",[0,64]," ",[0,34],";content:\x22\x22;height:",[0,34],";padding-left:",[0,20],";width:",[0,64],"}\n.",[1],"select__name{color:#333;font-size:15px;height:",[0,40],";line-height:",[0,40],"}\n.",[1],"select__content,.",[1],"select__name{display:-webkit-flex;display:flex}\n.",[1],"select__content{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-around;justify-content:space-around;padding-left:",[0,30],";width:calc(-60%)}\n.",[1],"select__addr{-webkit-line-clamp:2;-webkit-box-orient:vertical;word-wrap:break-word;-webkit-align-content:center;align-content:center;color:#333;display:-webkit-box;font-size:12px;line-height:1.4;overflow:hidden;overflow-wrap:break-word;text-align:left;text-overflow:-o-ellipsis-lastline;text-overflow:ellipsis}\n.",[1],"select__del,.",[1],"select__edit{height:100%;width:",[0,80],"!important}\n.",[1],"select__edit{background:url(https://s0.pipi.cn/wxapp/images/show/address/edit.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__del{background:url(https://s0.pipi.cn/wxapp/images/show/address/del.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__add{background:#fff;color:#666;font-size:",[0,26],";height:",[0,90],";line-height:",[0,90],";margin-bottom:",[0,140],";padding:0 ",[0,30],";position:relative;text-align:left}\n.",[1],"select__add::after{border:solid #979797;border-width:0 ",[0,2]," ",[0,2]," 0;content:\x22\x22;height:",[0,20],";position:absolute;right:",[0,30],";top:50%;-webkit-transform:translateY(-50%) rotate(-45deg);transform:translateY(-50%) rotate(-45deg);width:",[0,20],"}\n.",[1],"select__confirmwrapper{background:#f5f5f5;bottom:0;box-sizing:border-box;padding:",[0,30],";position:absolute;width:100%}\n.",[1],"select__confirm{background-color:#f03d37!important;border-radius:",[0,4],";color:#fff;font-size:15px;height:",[0,80],";line-height:",[0,80],"}\n.",[1],"select__confirm--disabled{opacity:.4;pointer-events:none}\n.",[1],"select__radio{background:url(https://obj.pipi.cn/festatic/common/media/1639635412784-unselect.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],";height:100%;width:",[0,80],"}\n.",[1],"select__radio--checked{background:url(https://s0.pipi.cn/wxapp/images/show/address/select.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],"}\n",],undefined,{path:"./pages/show/components/address/address-select.wxss"});
}