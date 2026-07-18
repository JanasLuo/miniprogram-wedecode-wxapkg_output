$gwx97_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_58 || [];
function gz$gwx97_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'passenger-item'])
Z([[7],[3,'height']])
Z([3,'main'])
Z([[7],[3,'canRemove']])
Z([3,'handleRemove'])
Z([3,'passenger-item-remove'])
Z([3,'icon iconfont icon-Delete'])
Z([[7],[3,'canCheck']])
Z([a,[3,' passenger-item-check iconfont '],[[2,'?:'],[[7],[3,'disabled']],[1,'local-icon-weigouxuanx-disable'],[[2,'?:'],[[7],[3,'isChecked']],[1,'icon-gouxuanx'],[1,'icon-weigouxuanx']]],[3,' ']])
Z([3,'passenger-item-content'])
Z([[2,'?:'],[[7],[3,'disabled']],[1,'main-info disabled-passenger-main-info passenger-item-view'],[1,'main-info passenger-item-view']])
Z([a,[3,' '],[[6],[[7],[3,'passenger']],[3,'passenger_name']],[3,' ']])
Z([3,'passenger-item-type base passenger-type'])
Z([a,z[12][1],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'1']],[[6],[[7],[3,'passenger']],[3,'isStudentToAdult']]],[1,'本次以成人票购买'],[[2,'+'],[[6],[[7],[3,'passengerTypes']],[[7],[3,'type']]],[1,'票']]],z[12][1]])
Z([[2,'&&'],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[[2,'!=='],[[6],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[3,'code']],[1,'0']]])
Z([3,'passenger-item-type base'])
Z([3,'base warn'])
Z([a,[[6],[[6],[[7],[3,'passenger']],[3,'passenger_status']],[3,'name']]])
Z([[2,'==='],[[7],[3,'type']],[1,'3']])
Z([3,'passenger-item-identity'])
Z([a,[3,' 使用'],z[12][2],[3,'的证件取票 ']])
Z([[2,'?:'],[[7],[3,'disabled']],[1,'passenger-item-identity disabled-passenger-main-info'],[1,'passenger-item-identity']])
Z([a,z[12][1],[[6],[[7],[3,'passenger']],[3,'passenger_id_type_name']]])
Z([3,'base'])
Z([a,[[7],[3,'encryptPassengerIdNo']]])
Z([[7],[3,'canEdit']])
Z([3,'handleEdit'])
Z([[2,'?:'],[[6],[[7],[3,'passenger']],[3,'passengerPhoneMissTip']],[1,'edit-margin'],[1,'']])
Z([3,'edit-icon'])
Z([3,'https://p1.meituan.net/travelcube/034c8552d4153287948e6b73419e6849528.png'])
Z([[7],[3,'tip']])
Z([3,'passenger-item-tip'])
Z([a,z[12][1],[[7],[3,'tip']],z[12][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_58=true;
var x=['./train/pages/grab-submit/components/passenger-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_58_1()
var hOMB=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var cQMB=_n('view')
_rz(z,cQMB,'class',3,e,s,gg)
var oRMB=_v()
_(cQMB,oRMB)
if(_oz(z,4,e,s,gg)){oRMB.wxVkey=1
var tUMB=_mz(z,'view',['catch:tap',5,'class',1],[],e,s,gg)
var eVMB=_n('text')
_rz(z,eVMB,'class',7,e,s,gg)
_(tUMB,eVMB)
_(oRMB,tUMB)
}
var lSMB=_v()
_(cQMB,lSMB)
if(_oz(z,8,e,s,gg)){lSMB.wxVkey=1
var bWMB=_n('view')
_rz(z,bWMB,'class',9,e,s,gg)
_(lSMB,bWMB)
}
var oXMB=_n('view')
_rz(z,oXMB,'class',10,e,s,gg)
var oZMB=_n('view')
_rz(z,oZMB,'class',11,e,s,gg)
var c2MB=_oz(z,12,e,s,gg)
_(oZMB,c2MB)
var h3MB=_n('text')
_rz(z,h3MB,'class',13,e,s,gg)
var o4MB=_oz(z,14,e,s,gg)
_(h3MB,o4MB)
_(oZMB,h3MB)
var f1MB=_v()
_(oZMB,f1MB)
if(_oz(z,15,e,s,gg)){f1MB.wxVkey=1
var c5MB=_n('text')
_rz(z,c5MB,'class',16,e,s,gg)
var o6MB=_n('text')
_rz(z,o6MB,'class',17,e,s,gg)
var l7MB=_oz(z,18,e,s,gg)
_(o6MB,l7MB)
_(c5MB,o6MB)
_(f1MB,c5MB)
}
f1MB.wxXCkey=1
_(oXMB,oZMB)
var xYMB=_v()
_(oXMB,xYMB)
if(_oz(z,19,e,s,gg)){xYMB.wxVkey=1
var a8MB=_n('view')
_rz(z,a8MB,'class',20,e,s,gg)
var t9MB=_oz(z,21,e,s,gg)
_(a8MB,t9MB)
_(xYMB,a8MB)
}
else{xYMB.wxVkey=2
var e0MB=_n('view')
_rz(z,e0MB,'class',22,e,s,gg)
var bANB=_oz(z,23,e,s,gg)
_(e0MB,bANB)
var oBNB=_n('text')
_rz(z,oBNB,'class',24,e,s,gg)
var xCNB=_oz(z,25,e,s,gg)
_(oBNB,xCNB)
_(e0MB,oBNB)
_(xYMB,e0MB)
}
xYMB.wxXCkey=1
_(cQMB,oXMB)
var aTMB=_v()
_(cQMB,aTMB)
if(_oz(z,26,e,s,gg)){aTMB.wxVkey=1
var oDNB=_mz(z,'view',['catch:tap',27,'class',1],[],e,s,gg)
var fENB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(oDNB,fENB)
_(aTMB,oDNB)
}
oRMB.wxXCkey=1
lSMB.wxXCkey=1
aTMB.wxXCkey=1
aTMB.wxXCkey=3
_(hOMB,cQMB)
var oPMB=_v()
_(hOMB,oPMB)
if(_oz(z,31,e,s,gg)){oPMB.wxVkey=1
var cFNB=_n('view')
_rz(z,cFNB,'class',32,e,s,gg)
var hGNB=_oz(z,33,e,s,gg)
_(cFNB,hGNB)
_(oPMB,cFNB)
}
oPMB.wxXCkey=1
_(r,hOMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = [$gwx97_XC_58, './train/pages/grab-submit/components/passenger-item/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxml'] = $gwx97_XC_58( './train/pages/grab-submit/components/passenger-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/passenger-item/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"passenger-item{box-sizing:border-box;color:#333;font-size:",[0,30],";padding:",[0,26]," ",[0,24]," ",[0,22],";position:relative}\n.",[1],"passenger-item::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scaleY(.5) translateZ(0);transform-origin:left bottom;width:100%}\n.",[1],"warn{color:#ff9a14}\n.",[1],"passenger-item\x3e.",[1],"main{align-items:center;display:flex}\n.",[1],"passenger-item .",[1],"base{margin-left:",[0,8],"}\n.",[1],"passenger-item-remove{width:",[0,64],"}\n.",[1],"passenger-item-remove\x3e.",[1],"icon{color:#ff6838;font-size:",[0,40],"}\n.",[1],"passenger-item-check{color:#d2d5d7;width:",[0,64],"}\n.",[1],"passenger-item-check.",[1],"icon-gouxuanx{color:var(--active-color)}\n.",[1],"passenger-item-content{flex:1}\n.",[1],"passenger-main-info{color:#333;font-size:",[0,30],"}\n.",[1],"passenger-item-view{align-items:center;color:#000;display:flex;font-family:PingFang SC;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"passenger-item-identity,.",[1],"passenger-item-type{color:#999;font-size:",[0,24],"}\n.",[1],"passenger-type{border:",[0,1]," solid #999;border-radius:",[0,6],";color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,30],";line-height:",[0,30],";margin:0 ",[0,6],";padding:",[0,1]," ",[0,6],";text-align:center}\n.",[1],"edit-icon{height:",[0,40],";margin-right:",[0,10],";width:",[0,40],"}\n.",[1],"edit-margin{margin-top:",[0,20],"}\n.",[1],"passenger-item-tip{color:#f5483b;font-size:",[0,22],";margin-left:",[0,62],";margin-right:",[0,62],";margin-top:",[0,5],"}\n.",[1],"disabled-passenger-main-info{color:rgba(0,0,0,.25)}\n.",[1],"local-icon-weigouxuanx-disable{background-color:#f2f3f6;border:",[0,2]," solid #d2d5d7;border-radius:",[0,6],";box-sizing:border-box;height:",[0,32],";margin-right:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./train/pages/grab-submit/components/passenger-item/index.wxss"});
}