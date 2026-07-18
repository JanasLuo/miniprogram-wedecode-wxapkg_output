$gwx97_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_59 || [];
function gz$gwx97_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-container'])
Z([3,'handleAddPassenger'])
Z([3,'add-passenger'])
Z([[6],[[7],[3,'selectedPassengers']],[3,'length']])
Z([3,'iconfont icon-tianjia'])
Z([3,'添加乘客 '])
Z([[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]])
Z([3,'passenger-list'])
Z([3,'passenger'])
Z([[7],[3,'selectedPassengers']])
Z([3,'encNo'])
Z([3,'handleRemovePassenger'])
Z([1,true])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'passenger']],[3,'passenger_type']])
Z([[12],[[6],[[7],[3,'checkIsInclude']],[3,'passengerCardNoFormatting']],[[5],[[6],[[7],[3,'passenger']],[3,'passenger_id_no']]]])
Z([3,'128rpx'])
Z([[7],[3,'passenger']])
Z(z[14])
Z([3,'idx'])
Z([3,'childPassenger'])
Z([[6],[[7],[3,'passenger']],[3,'childrenCount']])
Z(z[19])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'3'])
Z(z[16])
Z(z[17])
Z(z[26])
Z([3,'append-passenger'])
Z([3,'handleAppendPassenger'])
Z([3,'btn'])
Z([3,'添加乘客'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_59=true;
var x=['./train/pages/grab-submit/components/passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_59_1()
var cINB=_n('view')
_rz(z,cINB,'class',0,e,s,gg)
var oJNB=_mz(z,'view',['bind:tap',1,'class',1,'hidden',2],[],e,s,gg)
var lKNB=_n('view')
_rz(z,lKNB,'class',4,e,s,gg)
_(oJNB,lKNB)
var aLNB=_oz(z,5,e,s,gg)
_(oJNB,aLNB)
_(cINB,oJNB)
var tMNB=_n('view')
_rz(z,tMNB,'hidden',6,e,s,gg)
var eNNB=_n('view')
_rz(z,eNNB,'class',7,e,s,gg)
var bONB=_v()
_(eNNB,bONB)
var oPNB=function(oRNB,xQNB,fSNB,gg){
var hUNB=_mz(z,'passenger-item',['bind:onremove',11,'canRemove',1,'data-index',2,'data-type',3,'encryptPassengerIdNo',4,'height',5,'passenger',6,'type',7],[],oRNB,xQNB,gg)
_(fSNB,hUNB)
var oVNB=_v()
_(fSNB,oVNB)
var cWNB=function(lYNB,oXNB,aZNB,gg){
var e2NB=_mz(z,'passenger-item',['bind:onremove',23,'canRemove',1,'data-index',2,'data-type',3,'height',4,'passenger',5,'type',6],[],lYNB,oXNB,gg)
_(aZNB,e2NB)
return aZNB
}
oVNB.wxXCkey=4
_2z(z,21,cWNB,oRNB,xQNB,gg,oVNB,'childPassenger','idx','idx')
return fSNB
}
bONB.wxXCkey=4
_2z(z,9,oPNB,e,s,gg,bONB,'passenger','index','encNo')
_(tMNB,eNNB)
var b3NB=_n('view')
_rz(z,b3NB,'class',30,e,s,gg)
var o4NB=_mz(z,'view',['bind:tap',31,'class',1],[],e,s,gg)
var x5NB=_oz(z,33,e,s,gg)
_(o4NB,x5NB)
_(b3NB,o4NB)
_(tMNB,b3NB)
_(cINB,tMNB)
_(r,cINB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = [$gwx97_XC_59, './train/pages/grab-submit/components/passenger/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger/index.wxml'] = $gwx97_XC_59( './train/pages/grab-submit/components/passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/passenger/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"passenger-container{background:#fff;margin-top:10px;position:relative}\n.",[1],"passenger-container::before{border-top:",[0,2]," solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"add-passenger{align-items:center;color:var(--active-color);display:flex;font-size:",[0,30],";height:",[0,98],";justify-content:center;width:100%}\n.",[1],"icon-tianjia{font-size:",[0,40],";margin-right:",[0,16],"}\n.",[1],"append-passenger{align-items:center;box-sizing:border-box;color:var(--active-color);display:flex;font-size:",[0,30],";height:",[0,86],";padding-left:",[0,20],"}\n.",[1],"append-passenger \x3e .",[1],"btn{flex:1;position:relative;text-align:center}\n.",[1],"append-passenger \x3e .",[1],"btn + .",[1],"btn::before{border-left:",[0,2]," solid #e6e6e6;content:\x22\x22;display:inline-block;height:100%;left:0;position:absolute;top:0;transform:scaleX(.5) translateZ(0);transform-origin:left top}\n.",[1],"passenger-list::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"passenger-pop{display:flex;flex-direction:column;font-size:",[0,30],";height:",[0,850],"}\n.",[1],"passenger-pop-header{align-items:center;display:flex;font-size:",[0,30],";height:",[0,102],";justify-content:space-between;position:relative;width:100%}\n.",[1],"passenger-pop-header \x3e .",[1],"cancel,.",[1],"passenger-pop-header \x3e .",[1],"confirm{box-sizing:border-box;color:#666;line-height:",[0,102],";padding:0 ",[0,30],"}\n.",[1],"passenger-pop-action,.",[1],"passenger-pop-header \x3e .",[1],"confirm{color:var(--active-color)}\n.",[1],"passenger-pop-action{align-items:center;background-color:#fff;box-sizing:border-box;display:flex;font-size:",[0,30],";height:",[0,82],";padding:",[0,20],";position:relative;text-align:center}\n.",[1],"passenger-pop-action \x3e .",[1],"action{flex:1;position:relative}\n.",[1],"passenger-pop-action \x3e .",[1],"action + .",[1],"action::before{border-left:",[0,2]," solid #e6e6e6;content:\x22\x22;height:100%;left:0;position:absolute;top:0;transform:scaleX(.5) translateZ(0);transform-origin:left top}\n.",[1],"passenger-pop-list{background-color:#fff;flex:1;max-height:",[0,666],";position:relative}\n.",[1],"passenger-pop-list \x3e .",[1],"item{padding-bottom:",[0,22],";padding-top:",[0,26],";position:relative}\n.",[1],"passenger-pop-list \x3e .",[1],"item \x3e .",[1],"content{align-items:center;display:flex}\n.",[1],"passenger-pop-list \x3e .",[1],"item \x3e .",[1],"tip{color:#f5483b;font-size:",[0,22],";margin-left:",[0,62],";margin-right:43px;margin-top:",[0,5],"}\n.",[1],"passenger-pop-check{color:#d2d5d7;width:",[0,64],"}\n.",[1],"passenger-pop-check \x3e .",[1],"icon-gouxuanx{color:var(--active-color)}\n.",[1],"passenger-container::after,.",[1],"passenger-pop-action::after,.",[1],"passenger-pop-header::after,.",[1],"passenger-pop-list \x3e .",[1],"item::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n",],undefined,{path:"./train/pages/grab-submit/components/passenger/index.wxss"});
}