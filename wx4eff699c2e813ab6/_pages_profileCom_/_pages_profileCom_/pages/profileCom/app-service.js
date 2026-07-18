var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/profileCom/brokerAccount.json'] = {"enablePullDownRefresh":false,"navigationBarTitleText":"券商账户","backgroundColor":"#f5f6fa","usingComponents":{"add-broker-account-card":"/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard","broker-unbind-card":"/pages/profileCom/wzq-profile-page/components/brokerUnbindCard","broker-asset-card":"/components/accountBrokerAsset","account-broker-sheet":"/pages/apply/components/BrokerActionSheet","account-broker-password":"/pages/profileCom/components/accountBrokerPassword","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"account-broker-sheet":"view"}};
		__wxAppCode__['pages/profileCom/brokerUserName.json'] = {"enablePullDownRefresh":false,"navigationBarTitleText":" ","componentPlaceholder":{"account":"view","zhaoshang-username":"view","hualin-username":"view"},"usingComponents":{"mp-privacy-dialog":"/components/PrivacyDialog/index","zhaoshang-username":"plugin://wx821cd4a621f449e7/PluginAcccountUserName","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","hualin-username":"plugin://wx8c0059a9f61679d1/PluginAcccountUserName"}};
		__wxAppCode__['pages/profileCom/components/accountBrokerPassword.json'] = {"component":true,"usingComponents":{"zhao-shang":"/components/zhaoshang/password","hua-lin":"/components/hualin/password","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/components/extraCom.json'] = {"component":true,"usingComponents":{"protocol-update-banner":"/pages/account/components/protocolBanner","broker-action-sheet":"/pages/apply/components/BrokerActionSheet","task":"/pages/asyncCom/st-act-task/components/task/index","privacy-policy-modal":"/node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"protocol-update-banner":"view","broker-action-sheet":"view","task":"view"}};
		__wxAppCode__['pages/profileCom/components/index.json'] = {"component":true,"usingComponents":{"account":"/pages/profileCom/wzq-profile-page/Index","extra-com":"/pages/profileCom/components/extraCom","broker-user-name":"/pages/profileCom/brokerUserName","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/history.json'] = {"enablePullDownRefresh":false,"navigationBarTitleText":"浏览记录","backgroundColor":"#f5f6fa","usingComponents":{"account-history":"/pages/profileCom/wzq-profile-page/history/mp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/Index.json'] = {"component":true,"usingComponents":{"account-banner":"/pages/profileCom/wzq-profile-page/components/accountBanner","header-info":"/pages/profileCom/wzq-profile-page/components/header","common-func":"/pages/profileCom/wzq-profile-page/components/commonFunc/index","top-guide":"/pages/profileCom/wzq-profile-page/components/topGuide","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/MarketIcon.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/accountBanner.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryBlock.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryList.json'] = {"component":true,"usingComponents":{"basket-history-block":"/pages/profileCom/wzq-profile-page/components/basketHistoryBlock","empty-show":"/pages/profileCom/wzq-profile-page/components/emptyShow","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/brokerUnbindCard.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/commonFunc/index.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/emptyShow.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/header.json'] = {"component":true,"usingComponents":{"qianji-red-point-placeholder":"/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"qianji-red-point-placeholder":"view"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/historyTab.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryBlock.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryList.json'] = {"component":true,"usingComponents":{"news-history-block":"/pages/profileCom/wzq-profile-page/components/newsHistoryBlock","empty-show":"/pages/profileCom/wzq-profile-page/components/emptyShow","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryBlock.json'] = {"component":true,"usingComponents":{"market-icon":"/pages/profileCom/wzq-profile-page/components/MarketIcon","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryList.json'] = {"component":true,"usingComponents":{"stock-history-block":"/pages/profileCom/wzq-profile-page/components/stockHistoryBlock","empty-show":"/pages/profileCom/wzq-profile-page/components/emptyShow","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/profileCom/wzq-profile-page/components/topGuide.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/profileCom/wzq-profile-page/history/mp.json'] = {"component":true,"usingComponents":{"history-tab":"/pages/profileCom/wzq-profile-page/components/historyTab","stock-history-list":"/pages/profileCom/wzq-profile-page/components/stockHistoryList","basket-history-list":"/pages/profileCom/wzq-profile-page/components/basketHistoryList","news-history-list":"/pages/profileCom/wzq-profile-page/components/newsHistoryList","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx9 || [];
__WXML_GLOBAL__.ops_set.$gwx9=z;
__WXML_GLOBAL__.ops_init.$gwx9=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx9();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/profileCom/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/common/vendor"],{"11eb":function(e,t,n){var r=this&&this.__awaiter||function(e,t,n,r){return new(n||(n=Promise))((function(a,o){function c(e){try{i(r.next(e))}catch(e){o(e)}}function u(e){try{i(r.throw(e))}catch(e){o(e)}}function i(e){e.done?a(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(c,u)}i((r=r.apply(e,t||[])).next())}))},a=this&&this.__generator||function(e,t){var n,r,a,o,c={label:0,sent:function(){if(1&a[0])throw a[1];return a[1]},trys:[],ops:[]};return o={next:u(0),throw:u(1),return:u(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function u(o){return function(u){return function(o){if(n)throw new TypeError("Generator is already executing.");for(;c;)try{if(n=1,r&&(a=2&o[0]?r.return:o[0]?r.throw||((a=r.return)&&a.call(r),0):r.next)&&!(a=a.call(r,o[1])).done)return a;switch(r=0,a&&(o=[2&o[0],a.value]),o[0]){case 0:case 1:a=o;break;case 4:return c.label++,{value:o[1],done:!1};case 5:c.label++,r=o[1],o=[0];continue;case 7:o=c.ops.pop(),c.trys.pop();continue;default:if(!(a=(a=c.trys).length>0&&a[a.length-1])&&(6===o[0]||2===o[0])){c=0;continue}if(3===o[0]&&(!a||o[1]>a[0]&&o[1]<a[3])){c.label=o[1];break}if(6===o[0]&&c.label<a[1]){c.label=a[1],a=o;break}if(a&&c.label<a[2]){c.label=a[2],c.ops.push(o);break}a[2]&&c.ops.pop(),c.trys.pop();continue}o=t.call(e,c)}catch(e){o=[6,e],r=0}finally{n=a=0}if(5&o[0])throw o[1];return{value:o[0]?o[1]:void 0,done:!0}}([o,u])}}},o=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.judgeGrayUser=void 0;var c=o(n("cdb7")),u={appid:"base",schemaid:"gray_user_config"};t.judgeGrayUser=function(e,t,n,o){var i;return r(this,void 0,void 0,(function(){var r,s,l,f,h,d,p;return a(this,(function(a){switch(a.label){case 0:return a.trys.push([0,4,,5]),r=o,s=[],e?void 0!==r?[3,2]:n?[4,t.get(u)]:[2,!1]:[2,!1];case 1:if(200!==(l=a.sent()).code)return[2,!1];if(!((f=null===(i=l.data)||void 0===i?void 0:i.findIndex((function(e){return e.key===n||Number(e.key)===Number(n)})))>=0))return[2,!1];r=l.data[f].grayScale||0;try{s=(s=JSON.parse(l.data[f].whitelist)||[]).map((function(e){return"".concat(e).trim()}))}catch(e){s=[]}return[3,3];case 2:if(!(r>=0&&r<=99))return[2,!1];a.label=3;case 3:return h=new c.default(e,parseInt(n)).result(),d=h%100,p=s.findIndex((function(t){return t===e}))>=0,[2,d<r||p];case 4:return a.sent(),[2,!1];case 5:return[2]}}))}))}},"4d6e":function(e,t,n){n.d(t,"a",(function(){return o}));var r=n("45b3"),a=n("ed09");function o(){var e=Object(a.ref)([]);function t(t){var r="".concat(t),a=e.value.findIndex((function(e){return e.dealerCode===r}));a!==e.value.length-1&&n(e.value[a+1].dealerCode)}function n(n){var r="".concat(n),a=e.value.findIndex((function(e){return e.dealerCode===r}));a<0||(e.value[a].status?t(e.value[a].dealerCode):e.value[a].status=!0)}return{canRender:function(t){var n="".concat(t),r=e.value.find((function(e){return e.dealerCode===n}));return!r||r.status},setCardQueue:function(t){var a=!Object(r.hasFixedPluginRender)(),o=t.map((function(t){var n=e.value.find((function(e){return e.dealerCode===t}));return{dealerCode:"".concat(t),status:n?n.status:a}}));e.value=o,e.value.length&&n(e.value[0].dealerCode)},notifyNextRender:t,notifyCurrentRender:n,cardQueue:e}}},"556d2":function(e,t,n){var r=this&&this.__awaiter||function(e,t,n,r){return new(n||(n=Promise))((function(a,o){function c(e){try{i(r.next(e))}catch(e){o(e)}}function u(e){try{i(r.throw(e))}catch(e){o(e)}}function i(e){e.done?a(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(c,u)}i((r=r.apply(e,t||[])).next())}))},a=this&&this.__generator||function(e,t){var n,r,a,o,c={label:0,sent:function(){if(1&a[0])throw a[1];return a[1]},trys:[],ops:[]};return o={next:u(0),throw:u(1),return:u(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function u(o){return function(u){return function(o){if(n)throw new TypeError("Generator is already executing.");for(;c;)try{if(n=1,r&&(a=2&o[0]?r.return:o[0]?r.throw||((a=r.return)&&a.call(r),0):r.next)&&!(a=a.call(r,o[1])).done)return a;switch(r=0,a&&(o=[2&o[0],a.value]),o[0]){case 0:case 1:a=o;break;case 4:return c.label++,{value:o[1],done:!1};case 5:c.label++,r=o[1],o=[0];continue;case 7:o=c.ops.pop(),c.trys.pop();continue;default:if(!(a=(a=c.trys).length>0&&a[a.length-1])&&(6===o[0]||2===o[0])){c=0;continue}if(3===o[0]&&(!a||o[1]>a[0]&&o[1]<a[3])){c.label=o[1];break}if(6===o[0]&&c.label<a[1]){c.label=a[1],a=o;break}if(a&&c.label<a[2]){c.label=a[2],c.ops.push(o);break}a[2]&&c.ops.pop(),c.trys.pop();continue}o=t.call(e,c)}catch(e){o=[6,e],r=0}finally{n=a=0}if(5&o[0])throw o[1];return{value:o[0]?o[1]:void 0,done:!0}}([o,u])}}},o=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});var c=o(n("5684")),u=n("11eb");t.default=function(e,t,n){return r(void 0,void 0,void 0,(function(){return a(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,3]),[4,(0,u.judgeGrayUser)(e,c.default,t,n)];case 1:return[2,r.sent()];case 2:return r.sent(),[2,!1];case 3:return[2]}}))}))}},a060:function(e,t,n){n.d(t,"a",(function(){return u}));var r=n("ed09"),a=n("9051"),o=Object(r.ref)(!1),c=Object(r.ref)(!1);function u(){return{showPrivacyPolicy:o,didAgreeUserAgreement:c,handleProtocolStatusChange:function(){this.checkUserAgreementStatus()},checkUserAgreementStatus:function(){var e=!0;try{var t=a.e.store.protocolStatus;"string"==typeof t&&(e="agree"===t)}catch(e){}return c.value=e,c.value&&(o.value=!1),e},needUserAgreementStatus:function(){this.checkUserAgreementStatus()||(o.value=!0)},checkPrivacyAuth:function(){return o.value=!0,!0}}}},cdb7:function(e,t,n){!function(){var t;function n(e,r){var a=this instanceof n?this:t;if(a.reset(r),"string"==typeof e&&e.length>0&&a.hash(e),a!==this)return a}n.prototype.hash=function(e){var t,n,r,a,o;switch(o=e.length,this.len+=o,n=this.k1,r=0,this.rem){case 0:n^=o>r?65535&e.charCodeAt(r++):0;case 1:n^=o>r?(65535&e.charCodeAt(r++))<<8:0;case 2:n^=o>r?(65535&e.charCodeAt(r++))<<16:0;case 3:n^=o>r?(255&e.charCodeAt(r))<<24:0,n^=o>r?(65280&e.charCodeAt(r++))>>8:0}if(this.rem=o+this.rem&3,(o-=this.rem)>0){for(t=this.h1;t=5*(t=(t^=n=13715*(n=(n=11601*n+3432906752*(65535&n)&4294967295)<<15|n>>>17)+461832192*(65535&n)&4294967295)<<13|t>>>19)+3864292196&4294967295,!(r>=o);)n=65535&e.charCodeAt(r++)^(65535&e.charCodeAt(r++))<<8^(65535&e.charCodeAt(r++))<<16,n^=(255&(a=e.charCodeAt(r++)))<<24^(65280&a)>>8;switch(n=0,this.rem){case 3:n^=(65535&e.charCodeAt(r+2))<<16;case 2:n^=(65535&e.charCodeAt(r+1))<<8;case 1:n^=65535&e.charCodeAt(r)}this.h1=t}return this.k1=n,this},n.prototype.result=function(){var e,t;return e=this.k1,t=this.h1,e>0&&(t^=e=13715*(e=(e=11601*e+3432906752*(65535&e)&4294967295)<<15|e>>>17)+461832192*(65535&e)&4294967295),t^=this.len,t=51819*(t^=t>>>16)+2246770688*(65535&t)&4294967295,t=44597*(t^=t>>>13)+3266445312*(65535&t)&4294967295,(t^=t>>>16)>>>0},n.prototype.reset=function(e){return this.h1="number"==typeof e?e:0,this.rem=this.k1=this.len=0,this},t=new n,e.exports=n}()},e391:function(e,t,n){n.d(t,"a",(function(){return y}));var r=n("a34a"),a=n.n(r),o=n("b7e2"),c=n("ed09"),u=n("653b"),i=n("556d2"),s=n.n(i),l=n("a060"),f=n("769a"),h=function(e,t,n,r){return new(n||(n=Promise))((function(a,o){function c(e){try{i(r.next(e))}catch(e){o(e)}}function u(e){try{i(r.throw(e))}catch(e){o(e)}}function i(e){e.done?a(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(c,u)}i((r=r.apply(e,t||[])).next())}))},d=wx.getStorageSync("_qluin"),p={10800:"60001",10100:"60003",10500:"60005",11800:"60002",19900:"619900",21900:"60004"},v=function(e){return p[e]||e},b=Object(c.ref)(!1),w=Object(c.ref)("normal"),m=Object(l.a)().checkPrivacyAuth;function y(){var e=Object(c.getCurrentInstance)().proxy,t=getApp().globalData,n=Object(u.default)().isTradeEnable;function r(n){return h(this,void 0,void 0,a.a.mark((function r(){return a.a.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if("community"!==n.id){r.next=3;break}return i(),r.abrupt("return");case 3:if("ai"!==n.id){r.next=6;break}return t.navigateTo({url:"/pages/additional/webview/index?url=".concat(encodeURIComponent("https://wzq.tenpay.com/wzq/aics-cloud/xiaomi/page.do?channel=17&entry=zxg_applet&_=".concat(Date.now(),"&tag=").concat(v(e.dealercode),"&stat_data=Ifm00p000r013")))}),r.abrupt("return");case 6:if("simulate"!==n.id){r.next=11;break}return r.next=9,s()(d,"6151479712");case 9:r.sent&&(n.mpPath="/pages/mockTradeNew/home/index");case 11:case"end":return r.stop()}}),r)})))}function i(){var e=t.taskConfig||{},n=e.actid,r=e.tid,a=e.id,o=e.url,c="";r&&(c="?act_id=".concat(a,"&act_tid=").concat(r,"&act_actid=").concat(n,"&act_url=").concat(o)),wx.navigateTo({url:"/pages/square/index".concat(c)})}function l(e){return h(this,void 0,void 0,a.a.mark((function t(){var n;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,f.a.navToBrokerPage({path:"/pages".concat(e)});case 3:t.next=9;break;case 5:t.prev=5,t.t0=t.catch(0),n="ERR_MAINTAIN"===t.t0.retcode?t.t0.retmsg:"系统繁忙请稍后再试",wx.showModal({confirmText:"确定",content:n,showCancel:!1});case 9:case"end":return t.stop()}}),t,null,[[0,5]])})))}function p(e,t){if(wx.canIUse("web-view")){var n=t?"/pages/act/webview/main?url=":"/pages/additional/webview/index?url=";wx.navigateTo({url:n+encodeURIComponent(e)})}else wx.showModal({title:"提示",content:"当前微信版本过低，无法使用内嵌H5功能，请升级到最新微信版本后重试。",showCancel:!1})}return{showAccountBrokerSheet:b,accountBrokerSheetType:w,jumpDetail:function(e){return h(this,void 0,void 0,a.a.mark((function t(){var n,c;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=!1;try{n=m(e)}catch(e){}if(!n){t.next=4;break}return t.abrupt("return");case 4:return o.a.reportMTAData({eventName:"list_".concat(e.id,"_click")}),(c=e.mpStat||e.stat)&&o.a.reportMTAData({eventName:c}),t.next=9,r(e);case 9:e.isTrade&&l(e.path),e.mpPath&&(e.openUseWebview||e.openUseActWebview?setTimeout((function(){p(e.mpPath,e.openUseActWebview)}),300):e.switchTab?wx.switchTab({url:e.mpPath}):wx.navigateTo({url:e.mpPath}));case 11:case"end":return t.stop()}}),t)})))},tapAccountBroker:function(){wx.hideTabBar({}),o.a.reportMTAData({eventName:"base.new_profile.gobrokermanagement_click"}),w.value="normal",b.value=!0},toBrokerLogin:function(){wx.hideTabBar(),n.value?(w.value="login",b.value=!0):wx.switchTab({url:"/pages/index/trade"})},closeAccountBrokerSheet:function(){o.a.reportMTAData({eventName:"xcx_mine_account_broker_close"}),wx.showTabBar({}),b.value=!1,w.value="normal"}}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/profileCom/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/profileCom/wzq-profile-page/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/common/vendor"],{22699:function(e,t,n){n.d(t,"a",(function(){return f}));var r=n("a34a"),o=n.n(r),a=n("2a0d"),i=n("9051"),c=n("ed09"),u=n("4e6d"),s=(n.n(u),1e5);function f(){var e=Object(c.ref)(""),t=Object(c.ref)({welware:"",remind:""}),r=Object(c.ref)(!1);function f(e,t){var n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];if(e&&Number.isFinite(Number(e))){var r="mk"===t;e=Number(e);var o=r&&e>0&&n?"+":"";if(0===e)return 0;if(r&&(e/=100),Math.abs(e)>=s)return"".concat(o).concat(Object(u.toText)(e));var a="".concat(o).concat(r?Object(u.toCurrency)(e,2):e);return a}return""}return{mockTradeAsset:e,commonFuncDesc:t,isDataFetch:r,getUserCenterData:function(){return(n.n(u),function(e,t,n,r){return new(n||(n=Promise))((function(o,a){function i(e){try{u(r.next(e))}catch(e){a(e)}}function c(e){try{u(r.throw(e))}catch(e){a(e)}}function u(e){e.done?o(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(i,c)}u((r=r.apply(e,t||[])).next())}))})(this,void 0,void 0,o.a.mark((function n(){var c,u,s,l,p;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,n.next=3,a.b.queryVirtualAsset();case 3:0===(null==(c=n.sent)?void 0:c.retcode)?(u=c.golden_coin,s=c.mn_stock_info,l=c.price_alert,t.value.welware=+(null==u?void 0:u.coin_balance)?"".concat(f(u.coin_balance,"coin"),"金币"):"",t.value.remind=+(null==l?void 0:l.total_count)?"".concat(l.total_count||0,"个提醒"):"",p=(null==s?void 0:s.profit_loss)||(null==s?void 0:s.asset),e.value=p?"".concat(+(null==s?void 0:s.profit_loss)?"模拟盈亏 ":"总资产 ").concat(f(+(null==s?void 0:s.profit_loss)||+(null==s?void 0:s.asset)||0,"mk",!!+(null==s?void 0:s.profit_loss))):"",r.value=!0):i.e.toast("系统繁忙，请稍后重试","none"),n.next=11;break;case 7:n.prev=7,n.t0=n.catch(0),i.e.toast("系统繁忙，请稍后重试","none");case 11:case"end":return n.stop()}}),n,null,[[0,7]])})))}}}},"260c":function(e,t,n){var r=[{id:"welware",text:"我的福利",path:"https://wzq.tenpay.com/activity/page/welwareCenterNew/#/index",openUseLocation:!0,openUseActWebview:!0,stat:"base.new_profile.func_welware_click",imgClass:"img-welware"},{id:"history",text:"浏览记录",stat:"base.new_profile.func_history_click",name:"accountHistory"},{id:"personal",text:"社区记录",path:"https://wzq.tenpay.com/mp/v2/index.html#/personal/index",openUseWebview:!0,stat:"base.new_profile.func_profile_click"}],o=[{id:"remind",text:"股票提醒",name:"RemindIndex",stat:"base.new_profile.func_remind_click"},{id:"setting",text:"通用设置",authorizationId:"privacySetting",name:"SettingCenter",stat:"base.new_profile.setting_click"},{id:"ai",text:"帮助与反馈",authorizationId:"aiServer",stat:"base.new_profile.ai_service_click",mpStat:"xcx_mine_aiservice"}];t.a={MESSAGE_CONFIG:{id:"message",text:"消息盒子",name:"home-message",stat:"base.new_profile.message_click"},NEW_MESSAGE_CONFIG:{id:"messagev2",text:"消息盒子",name:"home-message-v2",stat:"base.new_profile.messagev2_click"},MOCKTRADE_CONFIG:{id:"simulate",text:"模拟炒股",name:"mocktrade",stat:"base.new_profile.asset_simulate_click",mpStat:"yy.mocktrade_click"},myServiceArr:r,otherSettingArr:o}},"2a0d":function(e,t,n){n.d(t,"a",(function(){return f}));var r=n("9051");function o(e){return(o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function a(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,i(r.key),r)}}function i(e){var t=function(e,t){if("object"!==o(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==o(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===o(t)?t:String(t)}var c="https://wzq.tenpay.com/",u="".concat(c,"svr/user/user_service/get_user_center_info"),s="".concat(c,"svr/stock/wzq_stock_adapter/user_browsing_record"),f={stock:"stock",basket:"stock_order",news:"news"},l=function(){function e(){!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e)}return function(e,t,n){t&&a(e.prototype,t),n&&a(e,n),Object.defineProperty(e,"prototype",{writable:!1})}(e,[{key:"queryVirtualAsset",value:function(){return r.e.request(u,r.c.GET)}},{key:"queryMyHistory",value:function(e,t,n){return r.e.request(s,r.c.POST,{record_type:e,offset_time:t,limit:n},{headers:{"Content-Type":"application/json"},forceCallback:!0})}},{key:"queryStockAdd",value:function(){var e=this.getLoginParams(r.e.ENV),t=[];for(var n in e){var o=e[n];t.push("".concat(encodeURIComponent(n),"=").concat(encodeURIComponent(o)))}var a="".concat("https://proxy.finance.qq.com/newstock/stockapp/zixuangu/stocklist","?").concat(t.join("&"));return r.e.request(a,r.c.GET,{forceCallback:!0})}},{key:"toggleChooseAdd",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"add",n="https://proxy.finance.qq.com/newstock/stockapp/Updstock/operseq",o=this.getLoginParams(r.e.ENV),a=[];for(var i in o){var c=o[i];a.push("".concat(encodeURIComponent(i),"=").concat(encodeURIComponent(c)))}var u="".concat(n,"?").concat(a.join("&")),s=[{act:"add"===t?"sa":"sd",code:e,timestamp:(new Date).getTime()}];return r.e.request(u,r.c.POST,{seq:JSON.stringify(s)})}},{key:"getLoginParams",value:function(e){return e===r.a.MP?{app:"wzqxcx",appid:"wx4ffb369b6881ee5e",openid:r.e.getStorage("_qluin"),fskey:r.e.getStorage("_qlskey"),check:11}:{app:"mini_h5",appid:"wx9cf8c670ebd68ce4",openid:r.e.getCookie("wzq_qluin"),fskey:r.e.getCookie("wzq_qlskey"),access_token:"",check:11,_devId:r.e.getCookie("wzq_qlskey"),buildType:"rdm"}}}]),e}();t.b=new l},"4e6d":function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.formatFloat=t.prefix=t.formatMoney=t.formatNoUnit=t.formatCommon=t.toCurrency=t.toText=t.fen2yuan=t.yuan2fen=void 0;var r=/^(-|\+)?[\d.]+$/;t.yuan2fen=function(e){return e=String(e),r.test(e)?(100*parseFloat(e)).toFixed(2):"0.00"},t.fen2yuan=function(e){return e=String(e),r.test(e)?(parseFloat(e)/100).toFixed(2):"0.00"},t.toText=function(e,t,n,r){var o=+e;if(isNaN(o))return e;var a=Math.abs(o);return r=r||1e4,t=void 0===t?2:t,n=n||"",a<Math.pow(10,4)||a<r?o=o.toFixed(t):a>=Math.pow(10,4)&&a<Math.pow(10,8)?o=(o/1e4).toFixed(t)+"万":a>=Math.pow(10,8)&&a<Math.pow(10,11)&&(o=(o/1e8).toFixed(t)+"亿"),o+n},t.toCurrency=function(e,t){e=String(e)||"",t=void 0===t?2:t;var n=/^(\-?)(\d+)(\.\d+)?$/.exec(e);if(null===n)return e;var r=null!=n&&RegExp.$1||"",o=null!=n&&RegExp.$2||"0",a=null!=n&&RegExp.$3||".00",i=o.length,c=i>3?i%3:0,u="",s=0==c?"":o.substr(0,c)+",",f=0;a=0==t?"":a.length>=t+1?a.substr(0,t+1):(a+new Array(t+1-a.length+1).join("0")).substr(0,t+1);for(var l=c;l<i;l++)u+=o.charAt(l),++f%3==0&&l<i-1&&(u+=",",f=0);return r+s+u+a},t.formatCommon=function(e,n,r,o){void 0===r&&(r=2),void 0===o&&(o=!1);var a=Math.abs(+e),i=r,c="";return isNaN(+e)?"--":(c=o&&a>999999.99&&a<1e8?(0,t.toCurrency)(a/1e4,i)+"万":o&&a>1e8?(0,t.toCurrency)(a/1e8,i)+"亿":(0,t.toCurrency)(a,i),+e<0?c="-"+c:n&&0!=+e&&/^[^+]/.test(c)&&(c="+"+c),c)},t.formatNoUnit=function(e,n,r){return void 0===r&&(r=2),(0,t.formatCommon)(e,n,r)},t.formatMoney=function(e,n,r){return void 0===r&&(r=2),(0,t.formatCommon)(e,n,r,!0)},t.prefix=function(e,t){var n=parseFloat(e);return Number.isNaN(n)||n<0?e:t?/^[^+-]/.test(e)?"+"+e:e:e>0&&/^[^+-]/.test(e)?"+"+e:e},t.formatFloat=function(e,t){if(void 0===t&&(t=2),Number.isNaN(e))return"--";var n=10*t;return Math.round(+e*n)/n+""},t.default={fen2yuan:t.fen2yuan,yuan2fen:t.yuan2fen,toText:t.toText,toCurrency:t.toCurrency,formatNoUnit:t.formatNoUnit,formatMoney:t.formatMoney,prefix:t.prefix,formatFloat:t.formatFloat}},"706c":function(e,t,n){n.d(t,"a",(function(){return s}));var r=n("a34a"),o=n.n(r),a=n("ed09"),i=n("9051"),c=n("5f03"),u=n("fc2c");n.n(u),n("4fd0");function s(){var e=Object(a.inject)("didAgreeUserAgreement"),t=Object(a.inject)("onCheckUserAgreementStatus");return{jumpDetail:function(r,a){return(n.n(u),n("4fd0"),function(e,t,n,r){return new(n||(n=Promise))((function(o,a){function i(e){try{u(r.next(e))}catch(e){a(e)}}function c(e){try{u(r.throw(e))}catch(e){a(e)}}function u(e){e.done?o(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(i,c)}u((r=r.apply(e,t||[])).next())}))})(this,void 0,void 0,o.a.mark((function n(){var s,f;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!r.id||"setting"===r.id||!e||e.value||"function"!=typeof t){n.next=3;break}return t(),n.abrupt("return");case 3:if(r.stat&&i.e.report(r.stat),"ai"!==r.id){n.next=12;break}return s="wzq_my_account",("mp"!==i.e.ENV?Object(u.detect)().env:{IS_LCT_XCX:!1}).IS_LCT_XCX&&(s="wzq_applet_stock"),f="https://wzq.tenpay.com/wzq/aics-cloud/xiaomi/page.do?channel=".concat(17,"&type=chat&_=").concat(+new Date,"&entry=").concat(s,"&stat=").concat("Ifm00p000r013"),setTimeout((function(){i.e.locationTo(f)}),300),n.abrupt("return");case 12:if("personal"!==r.id){n.next=15;break}return setTimeout((function(){i.e.locationTo("https://wzq.tenpay.com/mp/v2/index.html#/personal/index?from=miniapp")}),300),n.abrupt("return");case 15:if(!a){n.next=18;break}return setTimeout((function(){i.e.locationTo(a)}),300),n.abrupt("return");case 18:(r.name||r.path)&&(r.openUseLocation?setTimeout((function(){i.e.report("base.new_profile.link_test_click");var e=r.path;r.id,i.e.openExtraWebview(e,{},Object.assign({},r.openUseActWebview?{useAct:!0}:{}))}),300):c.a.routeTo({name:r.name}));case 19:case"end":return n.stop()}}),n)})))}}}},"769f":function(e,t,n){n.d(t,"a",(function(){return p}));var r=n("a34a"),o=n.n(r),a=n("ed09"),i=n("9051"),c=function(e,t,n,r){return new(n||(n=Promise))((function(o,a){function i(e){try{u(r.next(e))}catch(e){a(e)}}function c(e){try{u(r.throw(e))}catch(e){a(e)}}function u(e){e.done?o(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(i,c)}u((r=r.apply(e,t||[])).next())}))},u=Object(a.ref)(!0),s=Object(a.ref)(!1),f=Object(a.ref)({}),l=Object(a.ref)(!1);function p(){var e=Object(a.inject)("TradeFunc"),t=Object(a.inject)("useMultiBrokerCardInfo")();return{applyingList:t.applyingList,verifyingList:t.verifyingList,failedList:t.failedList,bindingList:t.bindingList,canBindList:t.canBindList,canApplyList:t.canApplyList,isMaintain:t.isMaintain,tradeEnable:u,isAccountBind:s,highestPriorityDealer:f,isOem:l,initData:function(){return c(this,void 0,void 0,o.a.mark((function t(){var n;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.fetchBrokerInfo();case 2:f.value=e.getCurrentBroker(),i.e.ENV===i.a.MP&&(u.value=e.getIsXcxTradeEnable()),s.value=e.isBind(),["stock","wzqlight"].includes("mpwzq")&&(n=e.getOemBindedList(),f.value=e.getRawHighestPriorityDealer(),l.value=e.isOEMBroker(f.value.code),l.value&&(s.value=-1!==n.findIndex((function(e){return e.code===f.value.code}))));case 6:case"end":return t.stop()}}),t)})))},navigateToTrade:function(t){return c(this,void 0,void 0,o.a.mark((function n(){return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:e.navToBrokerPage(t);case 1:case"end":return n.stop()}}),n)})))},getOriginalBindList:function(){return c(this,void 0,void 0,o.a.mark((function t(){var n,r,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.fetchBrokerInfo();case 2:return n=e.getCurrentBroker().code||"",r=e.getBindList(),a=(null==r?void 0:r.map((function(e){return e.code})))||[],t.abrupt("return",{bindBroker:n,bindBrokerList:a});case 6:case"end":return t.stop()}}),t)})))}}}},de36:function(e,t,n){n.d(t,"a",(function(){return r}));var r={maintain:"maintain",continue:"continue",verify:"verify",recover:"recover",unsupport:"unsupport",oem:"oem",loadfail:"loadfail"}},e9d8:function(e,t,n){n.d(t,"b",(function(){return u})),n.d(t,"c",(function(){return s})),n.d(t,"a",(function(){return f}));var r=n("5a0c"),o=n.n(r);function a(e){return function(e){if(Array.isArray(e))return i(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return i(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return i(e,t)}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function i(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function c(e){var t=o()(e),n=o()(),r=o()().subtract(1,"day"),a=n.startOf("day"),i=r.startOf("day");return t.isAfter(a)||t.isSame(a)?"今天":t.isAfter(i)||t.isSame(i)?"昨天":n.year()===t.year()?t.format("MM-DD"):t.format("YYYY-MM-DD")}function u(e){var t={};return e.forEach((function(e){var n=o()(+e.browsing_time).format("YYYY-MM-DD");t[n]||(t[n]={timeString:c(+e.browsing_time),data:[]}),t[n].data.push(e)})),Object.keys(t).sort((function(e,t){return t.localeCompare(e)})).map((function(e){return t[e]}))}function s(e,t){var n=e[e.length-1].data[0].browsing_time,r=t[0].data[0].browsing_time;if(new Date(+n).toISOString().split("T")[0]===new Date(+r).toISOString().split("T")[0]){var o,i=e[e.length-1];(o=i.data).splice.apply(o,[i.data.length,0].concat(a(t[0].data))),t.shift()}}function f(e,t,n){var r=[],o=(wx.getWindowInfo&&wx.getWindowInfo()||wx.getSystemInfoSync()).screenHeight;try{wx.createSelectorQuery().in(e).selectAll(".".concat(t)).boundingClientRect((function(e){e.forEach((function(e){var t=e.top,n=e.bottom,a=e.id;(t>0&&n<o||t>0&&t<o||n>0&&n<o||t<0&&n>o)&&r.push(a)})),n&&n(r)})).exec()}catch(e){return[]}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/profileCom/wzq-profile-page/common/vendor.js'});$gwx9_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_0 || [];
function gz$gwx9_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'broker-account-wrapper _div data-v-0958ae70'])
Z([3,'__l'])
Z([3,'data-v-0958ae70'])
Z([3,'2c971520-1'])
Z([[2,'>'],[[2,'+'],[[2,'+'],[[6],[[7],[3,'verifyingList']],[3,'length']],[[6],[[7],[3,'failedList']],[3,'length']]],[[6],[[7],[3,'applyingList']],[3,'length']]],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'verifying-item card-item _div data-v-0958ae70'])
Z([[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'code']]])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z(z[1])
Z([[6],[[7],[3,'item']],[3,'$orig']])
Z(z[2])
Z([3,'maintain'])
Z([[2,'+'],[1,'2c971520-2-'],[[7],[3,'index']]])
Z(z[1])
Z([3,'__e'])
Z(z[12])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickDetailBtn']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toApplyProgress']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[2,'+'],[[2,'+'],[1,'verifyingList.'],[[7],[3,'index']]],[1,'']]]]]]]]]]]])
Z([3,'verify'])
Z([[2,'+'],[1,'2c971520-3-'],[[7],[3,'index']]])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z([3,'fail-item card-item _div data-v-0958ae70'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z(z[1])
Z(z[12])
Z(z[2])
Z(z[14])
Z([[2,'+'],[1,'2c971520-4-'],[[7],[3,'index']]])
Z(z[1])
Z(z[17])
Z(z[12])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickDetailBtn']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toApplyProgress']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[2,'+'],[[2,'+'],[1,'failedList.'],[[7],[3,'index']]],[1,'']]]]]]]]]]]])
Z([3,'recover'])
Z([[2,'+'],[1,'2c971520-5-'],[[7],[3,'index']]])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z([3,'applying-item _div data-v-0958ae70'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'m2']])
Z(z[1])
Z(z[12])
Z(z[2])
Z(z[14])
Z([[2,'+'],[1,'2c971520-6-'],[[7],[3,'index']]])
Z(z[1])
Z(z[17])
Z(z[12])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickDetailBtn']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'toApplyProgress']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[2,'+'],[[2,'+'],[1,'applyingList.'],[[7],[3,'index']]],[1,'']]]]]]]]]]]])
Z([3,'continue'])
Z([[2,'+'],[1,'2c971520-7-'],[[7],[3,'index']]])
Z([[2,'>'],[[6],[[7],[3,'bindingList']],[3,'length']],[1,0]])
Z([3,'__i0__'])
Z(z[6])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z([3,'binding-item card-item _div data-v-0958ae70'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'m3']])
Z(z[1])
Z(z[12])
Z(z[2])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'code']],[[6],[[7],[3,'highestPriorityDealer']],[3,'code']]])
Z(z[14])
Z([[2,'+'],[1,'2c971520-8-'],[[7],[3,'__i0__']]])
Z(z[1])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'code']])
Z(z[2])
Z(z[69])
Z([[2,'+'],[1,'2c971520-9-'],[[7],[3,'__i0__']]])
Z(z[1])
Z(z[17])
Z([3,'last-card data-v-0958ae70'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'goAddBrokerAccount']]]]]]]]])
Z([3,'2c971520-10'])
Z(z[1])
Z(z[17])
Z(z[2])
Z([[2,'!'],[[7],[3,'showAccountBrokerSheet']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'closeAccountBrokerSheet']]]]]]]]])
Z([[7],[3,'accountBrokerSheetType']])
Z([3,'2c971520-11'])
Z([[2,'!'],[[7],[3,'isPc']]])
Z(z[1])
Z(z[2])
Z([3,'2c971520-12'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_0=true;
var x=['./pages/profileCom/brokerAccount.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var cF=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
}
var hG=_v()
_(oB,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['class',8,'itemId',1],[],oJ,cI,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,10,oJ,cI,gg)){eN.wxVkey=1
var bO=_mz(z,'broker-unbind-card',['bind:__l',11,'broker',1,'class',2,'type',3,'vueId',4],[],oJ,cI,gg)
_(eN,bO)
}
else{eN.wxVkey=2
var oP=_mz(z,'broker-unbind-card',['bind:__l',16,'bind:clickDetailBtn',1,'broker',2,'class',3,'data-event-opts',4,'type',5,'vueId',6],[],oJ,cI,gg)
_(eN,oP)
}
eN.wxXCkey=1
eN.wxXCkey=3
eN.wxXCkey=3
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,7,oH,e,s,gg,hG,'item','index','')
var xQ=_v()
_(oB,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_mz(z,'view',['class',26,'itemId',1],[],cT,fS,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,28,cT,fS,gg)){oX.wxVkey=1
var lY=_mz(z,'broker-unbind-card',['bind:__l',29,'broker',1,'class',2,'type',3,'vueId',4],[],cT,fS,gg)
_(oX,lY)
}
else{oX.wxVkey=2
var aZ=_mz(z,'broker-unbind-card',['bind:__l',34,'bind:clickDetailBtn',1,'broker',2,'class',3,'data-event-opts',4,'type',5,'vueId',6],[],cT,fS,gg)
_(oX,aZ)
}
oX.wxXCkey=1
oX.wxXCkey=3
oX.wxXCkey=3
_(hU,cW)
return hU
}
xQ.wxXCkey=4
_2z(z,25,oR,e,s,gg,xQ,'item','index','')
var t1=_v()
_(oB,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'view',['class',44,'itemId',1],[],o4,b3,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,46,o4,b3,gg)){c8.wxVkey=1
var h9=_mz(z,'broker-unbind-card',['bind:__l',47,'broker',1,'class',2,'type',3,'vueId',4],[],o4,b3,gg)
_(c8,h9)
}
else{c8.wxVkey=2
var o0=_mz(z,'broker-unbind-card',['bind:__l',52,'bind:clickDetailBtn',1,'broker',2,'class',3,'data-event-opts',4,'type',5,'vueId',6],[],o4,b3,gg)
_(c8,o0)
}
c8.wxXCkey=1
c8.wxXCkey=3
c8.wxXCkey=3
_(x5,f7)
return x5
}
t1.wxXCkey=4
_2z(z,43,e2,e,s,gg,t1,'item','index','')
var oD=_v()
_(oB,oD)
if(_oz(z,59,e,s,gg)){oD.wxVkey=1
}
var cAB=_v()
_(oB,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_mz(z,'view',['class',63,'itemId',1],[],aDB,lCB,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,65,aDB,lCB,gg)){oHB.wxVkey=1
var xIB=_mz(z,'broker-unbind-card',['bind:__l',66,'broker',1,'class',2,'isCurrentBroker',3,'type',4,'vueId',5],[],aDB,lCB,gg)
_(oHB,xIB)
}
else{oHB.wxVkey=2
var oJB=_mz(z,'broker-asset-card',['bind:__l',72,'brokerCode',1,'class',2,'isCurrentBroker',3,'vueId',4],[],aDB,lCB,gg)
_(oHB,oJB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
oHB.wxXCkey=3
_(tEB,bGB)
return tEB
}
cAB.wxXCkey=4
_2z(z,62,oBB,e,s,gg,cAB,'item','__i0__','')
var fKB=_mz(z,'add-broker-account-card',['bind:__l',77,'bind:click',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(oB,fKB)
var cLB=_mz(z,'account-broker-sheet',['bind:__l',82,'bind:close',1,'class',2,'data-custom-hidden',3,'data-event-opts',4,'type',5,'vueId',6],[],e,s,gg)
_(oB,cLB)
var fE=_v()
_(oB,fE)
if(_oz(z,89,e,s,gg)){fE.wxVkey=1
var hMB=_mz(z,'account-broker-password',['bind:__l',90,'class',1,'vueId',2],[],e,s,gg)
_(fE,hMB)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/brokerAccount.wxml'] = [$gwx9_XC_0, './pages/profileCom/brokerAccount.wxml'];else __wxAppCode__['pages/profileCom/brokerAccount.wxml'] = $gwx9_XC_0( './pages/profileCom/brokerAccount.wxml' );
	;__wxRoute = "pages/profileCom/brokerAccount";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/brokerAccount.js";define("pages/profileCom/brokerAccount.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/brokerAccount"],{"1c76":function(e,n,t){t.r(n),function(e){var n=t("6cdc");t.n(n),t("66fd"),e(t("444d").a)}.call(this,t("543d").createPage)},"444d":function(e,n,t){var r=t("a34a"),o=t.n(r),i=t("ed09"),c=t("58e0"),a=t("68a7"),u=t("d29c"),s=t("653b"),l=t("e391"),p=t("4d6e"),d=t("45b3");function f(e,n,t,r,o,i,c){try{var a=e[i](c),u=a.value}catch(e){return void t(e)}a.done?n(u):Promise.resolve(u).then(r,o)}var g=getApp().globalData,h={components:{AddBrokerAccountCard:function(){t.e("/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard").then(function(){return resolve(t("9a60"))}.bind(null,t)).catch(t.oe)},BrokerUnbindCard:function(){Promise.all([t.e("/pages/profileCom/wzq-profile-page/common/vendor"),t.e("/pages/profileCom/wzq-profile-page/components/brokerUnbindCard")]).then(function(){return resolve(t("74d0"))}.bind(null,t)).catch(t.oe)},BrokerAssetCard:function(){t.e("components/accountBrokerAsset").then(function(){return resolve(t("9720"))}.bind(null,t)).catch(t.oe)},AccountBrokerSheet:function(){Promise.all([t.e("common/vendor"),t.e("pages/apply/components/BrokerActionSheet")]).then(function(){return resolve(t("37b1"))}.bind(null,t)).catch(t.oe)},AccountBrokerPassword:function(){t.e("pages/profileCom/components/accountBrokerPassword").then(function(){return resolve(t("3907"))}.bind(null,t)).catch(t.oe)}},setup:function(){var e,n,t=(null===(e=g.detect)||void 0===e||null===(n=e.env)||void 0===n?void 0:n.IS_PCWEIXIN)||!1,r=Object(a.a)(),o=r.applyingList,u=r.verifyingList,d=r.failedList,f=r.bindingList,h=r.isMaintain,m=r.canApplyList,v=r.canBindList,b=r.toApplyProgressPage,L=Object(s.default)(),B=L.rawHighestPriorityDealer,_=L.fetchData,k=Object(l.a)(),P=k.tapAccountBroker,A=k.showAccountBrokerSheet,S=k.accountBrokerSheetType,w=k.closeAccountBrokerSheet,y=Object(p.a)();return Object(i.provide)("cardLoadManager",y),{highestPriorityDealer:B,applyingList:o,verifyingList:u,failedList:d,bindingList:f,isMaintain:h,showAccountBrokerSheet:A,accountBrokerSheetType:S,closeAccountBrokerSheet:w,BULLETIN_TYPE:c.BULLETIN_TYPE,toApplyProgress:function(e){b(e)},goAddBrokerAccount:function(){0!==m.value.length||0!==v.value.length?P():wx.showToast({title:"你绑定的券商已达上限,请解绑其他券商后再尝试",icon:"none",duration:2e3})},isPc:t,fetchData:_}},methods:{getMultiBrokerStr:function(){if(Object(d.hasFixedPluginRender)())return"";var e=Object(u.b)().multiBrokerRes,n="";try{n=JSON.stringify(e)}catch(e){n=""}return n}},onShow:function(){var e,n=this;return(e=o.a.mark((function e(){var t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.preStr||(n.preStr=n.getMultiBrokerStr()),e.next=3,n.fetchData();case 3:Object(d.hasFixedPluginRender)()||(t=n.getMultiBrokerStr(),n.preStr!==t&&wx.reLaunch({url:"/pages/profileCom/brokerAccount"}));case 4:case"end":return e.stop()}}),e)})),function(){var n=this,t=arguments;return new Promise((function(r,o){var i=e.apply(n,t);function c(e){f(i,r,o,c,a,"next",e)}function a(e){f(i,r,o,c,a,"throw",e)}c(void 0)}))})()},onHide:function(){this.preStr=this.getMultiBrokerStr()}},m=(t("bcd5"),t("2877")),v=Object(m.a)(h,(function(){var e=this,n=(e.$createElement,e._self._c,e.__map(e.verifyingList,(function(n,t){return{$orig:e.__get_orig(n),m0:e.isMaintain(n,e.BULLETIN_TYPE.APPLY)}}))),t=e.__map(e.failedList,(function(n,t){return{$orig:e.__get_orig(n),m1:e.isMaintain(n,e.BULLETIN_TYPE.APPLY)}})),r=e.__map(e.applyingList,(function(n,t){return{$orig:e.__get_orig(n),m2:e.isMaintain(n,e.BULLETIN_TYPE.TRADE)}})),o=e.__map(e.bindingList,(function(n,t){return{$orig:e.__get_orig(n),m3:e.isMaintain(n,e.BULLETIN_TYPE.TRADE)}}));e.$mp.data=Object.assign({},{$root:{l0:n,l1:t,l2:r,l3:o}})}),[],!1,null,"0958ae70",null);n.a=v.exports},"510f":function(e,n,t){},bcd5:function(e,n,t){var r=t("510f");t.n(r).a}},[["1c76","common/runtime","common/vendor","pages/profileCom/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/profileCom/brokerAccount.js'});require("pages/profileCom/brokerAccount.js");$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-1c3a4b2c'])
Z([3,'__l'])
Z([3,'data-v-1c3a4b2c'])
Z([3,'7b848609-1'])
Z([[2,'&&'],[[7],[3,'isSupportBrokerPlugin']],[[2,'!'],[[7],[3,'isMaintain']]]])
Z(z[0])
Z([[7],[3,'isZhaoShang']])
Z(z[1])
Z([3,'__e'])
Z(z[2])
Z([3,'wx'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^setUserName']],[[4],[[5],[[4],[[5],[1,'handleSetUserName']]]]]]]]])
Z([3,'7b848609-2'])
Z([[7],[3,'isHuaLin']])
Z(z[1])
Z(z[8])
Z(z[2])
Z(z[10])
Z(z[11])
Z([3,'7b848609-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./pages/profileCom/brokerUserName.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var lQB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(cOB,lQB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,4,e,s,gg)){oPB.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',5,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,6,e,s,gg)){tSB.wxVkey=1
var eTB=_mz(z,'zhaoshang-username',['bind:__l',7,'bind:setUserName',1,'class',2,'data-com-type',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(tSB,eTB)
}
else{tSB.wxVkey=2
var bUB=_v()
_(tSB,bUB)
if(_oz(z,13,e,s,gg)){bUB.wxVkey=1
var oVB=_mz(z,'hualin-username',['bind:__l',14,'bind:setUserName',1,'class',2,'data-com-type',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(bUB,oVB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
}
tSB.wxXCkey=1
tSB.wxXCkey=3
tSB.wxXCkey=3
_(oPB,aRB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/brokerUserName.wxml'] = [$gwx9_XC_1, './pages/profileCom/brokerUserName.wxml'];else __wxAppCode__['pages/profileCom/brokerUserName.wxml'] = $gwx9_XC_1( './pages/profileCom/brokerUserName.wxml' );
	;__wxRoute = "pages/profileCom/brokerUserName";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/brokerUserName.js";define("pages/profileCom/brokerUserName.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/brokerUserName"],{"2f41":function(e,t,r){var n=r("653b"),o=r("a88d"),i=r("58e0"),u=r("ed09");function c(e){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function a(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function l(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?a(Object(r),!0).forEach((function(t){s(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):a(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function s(e,t,r){return(t=function(e){var t=function(e,t){if("object"!==c(e)||null===e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!==c(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===c(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var f={setup:function(e,t){var r,c,a=t.emit,s=(null===(r=getApp().globalData.detect)||void 0===r||null===(c=r.env)||void 0===c?void 0:c.IS_PCWEIXIN)||!1,f=Object(n.default)(),b=f.highestPriorityDealer,p=void 0===b?{}:b,m=f.getIsHighestDealerMaintain,v=f.hasBind,y=f.isBrokerPluginEnable,d=Object(o.a)(p);return l(l({isMaintain:m(i.BULLETIN_TYPE.TRADE),isSupportBrokerPlugin:Object(u.computed)((function(){return y(p.value.code)&&!s&&v.value}))},d),{},{handleSetUserName:function(e){var t,r,n=(null==e||null===(t=e.detail)||void 0===t||null===(r=t.__args__)||void 0===r?void 0:r[0])||"";n.userName&&a("setUserName",n.userName)}})}},b=r("2877"),p=Object(b.a)(f,(function(){this.$createElement;this._self._c}),[],!1,null,"1c3a4b2c",null);t.a=p.exports},a365:function(e,t,r){r.r(t),function(e){var t=r("6cdc");r.n(t),r("66fd"),e(r("2f41").a)}.call(this,r("543d").createPage)}},[["a365","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/profileCom/brokerUserName.js'});require("pages/profileCom/brokerUserName.js");$gwx9_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_2 || [];
function gz$gwx9_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container data-v-3d0eb7e3'])
Z([[7],[3,'canZhangshangRender']])
Z([3,'__l'])
Z([3,'data-v-3d0eb7e3'])
Z([3,'0174d030-1'])
Z([[7],[3,'canHualinRender']])
Z(z[2])
Z(z[3])
Z([3,'0174d030-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_2=true;
var x=['./pages/profileCom/components/accountBrokerPassword.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_2_1()
var oXB=_n('view')
_rz(z,oXB,'class',0,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,1,e,s,gg)){fYB.wxVkey=1
var h1B=_mz(z,'zhao-shang',['bind:__l',2,'class',1,'vueId',2],[],e,s,gg)
_(fYB,h1B)
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,5,e,s,gg)){cZB.wxVkey=1
var o2B=_mz(z,'hua-lin',['bind:__l',6,'class',1,'vueId',2],[],e,s,gg)
_(cZB,o2B)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
cZB.wxXCkey=3
_(r,oXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/components/accountBrokerPassword.wxml'] = [$gwx9_XC_2, './pages/profileCom/components/accountBrokerPassword.wxml'];else __wxAppCode__['pages/profileCom/components/accountBrokerPassword.wxml'] = $gwx9_XC_2( './pages/profileCom/components/accountBrokerPassword.wxml' );
	;__wxRoute = "pages/profileCom/components/accountBrokerPassword";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/components/accountBrokerPassword.js";define("pages/profileCom/components/accountBrokerPassword.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/components/accountBrokerPassword"],{3907:function(n,e,t){t.r(e);var o=t("68a7"),c=t("ed09"),a=t("c23e"),r=t("b771"),u=t("cd12"),s={components:{ZhaoShang:a.a,HuaLin:r.a},setup:function(){var n=Object(o.a)().bindingList,e=Object(c.computed)((function(){return n.value.find((function(n){return"10800"===n.code&&!n.tradeMaintain}))})),t=Object(c.computed)((function(){return n.value.find((function(n){return"10100"===n.code&&!n.tradeMaintain}))})),a=Object(c.inject)("cardLoadManager");return{canZhangshangRender:Object(c.computed)((function(){return a.canRender(u.BROKER_CODE.ZHAOSHANG)&&e.value})),canHualinRender:Object(c.computed)((function(){return a.canRender(u.BROKER_CODE.HUALIN)&&t.value}))}}},l=t("2877"),i=Object(l.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"3d0eb7e3",null);e.default=i.exports},b771:function(n,e,t){var o={data:function(){return{componentEle:".plugin-password"}}},c=t("2877"),a=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.a=a.exports},c23e:function(n,e,t){var o={data:function(){return{componentEle:".plugin-password"}}},c=t("2877"),a=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.a=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/profileCom/components/accountBrokerPassword-create-component",{"pages/profileCom/components/accountBrokerPassword-create-component":function(n,e,t){t("543d").createComponent(t("3907"))}},[["pages/profileCom/components/accountBrokerPassword-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/components/accountBrokerPassword.js'});require("pages/profileCom/components/accountBrokerPassword.js");$gwx9_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_3 || [];
function gz$gwx9_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'extra-com-wrapper _div data-v-a742d7a6'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-a742d7a6'])
Z([[2,'!'],[[7],[3,'showAccountBrokerSheet']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'closeAccountBrokerSheet']]]]]]]]])
Z([[7],[3,'accountBrokerSheetType']])
Z([3,'871a26cc-1'])
Z(z[1])
Z(z[3])
Z([3,'871a26cc-2'])
Z([[7],[3,'showTask']])
Z(z[1])
Z(z[3])
Z([3,'871a26cc-3'])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showPrivacyPolicy']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'showPrivacyPolicy']])
Z([3,'871a26cc-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_3=true;
var x=['./pages/profileCom/components/extraCom.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_3_1()
var o4B=_n('view')
_rz(z,o4B,'class',0,e,s,gg)
var a6B=_mz(z,'broker-action-sheet',['bind:__l',1,'bind:close',1,'class',2,'data-custom-hidden',3,'data-event-opts',4,'type',5,'vueId',6],[],e,s,gg)
_(o4B,a6B)
var t7B=_mz(z,'protocol-update-banner',['bind:__l',8,'class',1,'vueId',2],[],e,s,gg)
_(o4B,t7B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,11,e,s,gg)){l5B.wxVkey=1
var e8B=_mz(z,'task',['bind:__l',12,'class',1,'vueId',2],[],e,s,gg)
_(l5B,e8B)
}
var b9B=_mz(z,'privacy-policy-modal',['bind:__l',15,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(o4B,b9B)
l5B.wxXCkey=1
l5B.wxXCkey=3
_(r,o4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/components/extraCom.wxml'] = [$gwx9_XC_3, './pages/profileCom/components/extraCom.wxml'];else __wxAppCode__['pages/profileCom/components/extraCom.wxml'] = $gwx9_XC_3( './pages/profileCom/components/extraCom.wxml' );
	;__wxRoute = "pages/profileCom/components/extraCom";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/components/extraCom.js";define("pages/profileCom/components/extraCom.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/components/extraCom"],{6837:function(e,o,t){t.r(o);var n=t("a060"),c=t("e391"),r=t("9051"),s=(getApp().globalData,{components:{ProtocolUpdateBanner:function(){t.e("pages/account/components/protocolBanner").then(function(){return resolve(t("05b2"))}.bind(null,t)).catch(t.oe)},BrokerActionSheet:function(){Promise.all([t.e("common/vendor"),t.e("pages/apply/components/BrokerActionSheet")]).then(function(){return resolve(t("37b1"))}.bind(null,t)).catch(t.oe)},task:function(){Promise.all([t.e("/pages/asyncCom/st-act-task/common/vendor"),t.e("common/vendor"),t.e("/pages/asyncCom/st-act-task/components/task/index")]).then(function(){return resolve(t("5292"))}.bind(null,t)).catch(t.oe)},PrivacyPolicyModal:function(){Promise.all([t.e("common/vendor"),t.e("node-modules/@tencent/wzq-privacy-policy-modal/PrivacyPolicyModal")]).then(function(){return resolve(t("be68"))}.bind(null,t)).catch(t.oe)}},inject:["taskSelector"],provide:function(){return{stockBridge:this.stockBridge}},setup:function(){var e=Object(n.a)(),o=e.showPrivacyPolicy,t=e.didAgreeUserAgreement,r=e.handleProtocolStatusChange,s=e.checkUserAgreementStatus,a=Object(c.a)();return{didAgreeUserAgreement:t,showPrivacyPolicy:o,handleProtocolStatusChange:r,checkUserAgreementStatus:s,showAccountBrokerSheet:a.showAccountBrokerSheet,accountBrokerSheetType:a.accountBrokerSheetType,closeAccountBrokerSheet:a.closeAccountBrokerSheet}},data:function(){return{showTask:!1,stockBridge:r.e}},created:function(){wx.showTabBar({}),this.checkUserAgreementStatus()||(r.e.store.unsubscribeProtocolStatus(this.handleProtocolStatusChange),r.e.store.subscribeProtocolStatus(this.handleProtocolStatusChange))},destroyed:function(){this.didAgreeUserAgreement||r.e.store.unsubscribeProtocolStatus(this.handleProtocolStatusChange)},onPageShow:function(){var e=this;this.checkUserAgreementStatus()||(r.e.store.unsubscribeProtocolStatus(this.handleProtocolStatusChange),r.e.store.subscribeProtocolStatus(this.handleProtocolStatusChange)),this.$nextTick((function(){e.showTask=!0})),this.accountBrokerSheetType="normal"},onPageHide:function(){var e;wx.showTabBar({}),this.showAccountBrokerSheet=!1,this.showTask=!1,this.didAgreeUserAgreement||r.e.store.unsubscribeProtocolStatus(this.handleProtocolStatusChange),null!==(e=getApp().globalData)&&void 0!==e&&e.taskConfig&&(getApp().globalData.taskConfig={})},detached:function(){this.showAccountBrokerSheet=!1,this.showTask=!1}}),a=t("2877"),i=Object(a.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"a742d7a6",null);o.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/profileCom/components/extraCom-create-component",{"pages/profileCom/components/extraCom-create-component":function(e,o,t){t("543d").createComponent(t("6837"))}},[["pages/profileCom/components/extraCom-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/components/extraCom.js'});require("pages/profileCom/components/extraCom.js");$gwx9_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_4 || [];
function gz$gwx9_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-6b689a60'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z(z[2])
Z([3,'data-v-6b689a60 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^goLogin']],[[4],[[5],[[4],[[5],[1,'toBrokerLogin']]]]]]]],[[4],[[5],[[5],[1,'^mounted']],[[4],[[5],[[4],[[5],[1,'handleComMounted']]]]]]]],[[4],[[5],[[5],[1,'^getTaskSelector']],[[4],[[5],[[4],[[5],[1,'getTaskSelector']]]]]]]]])
Z([3,'accountRef'])
Z([[7],[3,'hasBind']])
Z([[7],[3,'isPc']])
Z([[7],[3,'isTradeEnable']])
Z([[7],[3,'premoteMixin']])
Z([[7],[3,'userInfo']])
Z([[7],[3,'userName']])
Z([3,'35e9e51f-1'])
Z([[7],[3,'isRendered']])
Z(z[1])
Z([3,'data-v-6b689a60'])
Z([3,'35e9e51f-2'])
Z(z[1])
Z(z[2])
Z(z[17])
Z([[4],[[5],[[4],[[5],[[5],[1,'^setUserName']],[[4],[[5],[[4],[[5],[1,'handleSetUserName']]]]]]]]])
Z([3,'35e9e51f-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_4=true;
var x=['./pages/profileCom/components/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_4_1()
var xAC=_n('view')
_rz(z,xAC,'class',0,e,s,gg)
var fCC=_mz(z,'account',['bind:__l',1,'bind:getTaskSelector',1,'bind:goLogin',2,'bind:mounted',3,'class',4,'data-event-opts',5,'data-ref',6,'hasBind',7,'isPc',8,'isTradeEnable',9,'premoteMixin',10,'userInfo',11,'userName',12,'vueId',13],[],e,s,gg)
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,15,e,s,gg)){oBC.wxVkey=1
var cDC=_mz(z,'extra-com',['bind:__l',16,'class',1,'vueId',2],[],e,s,gg)
_(oBC,cDC)
}
var hEC=_mz(z,'broker-user-name',['bind:__l',19,'bind:setUserName',1,'class',2,'data-event-opts',3,'vueId',4],[],e,s,gg)
_(xAC,hEC)
oBC.wxXCkey=1
oBC.wxXCkey=3
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/components/index.wxml'] = [$gwx9_XC_4, './pages/profileCom/components/index.wxml'];else __wxAppCode__['pages/profileCom/components/index.wxml'] = $gwx9_XC_4( './pages/profileCom/components/index.wxml' );
	;__wxRoute = "pages/profileCom/components/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/components/index.js";define("pages/profileCom/components/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/components/index"],{"2f41":function(e,t,n){var r=n("653b"),o=n("a88d"),a=n("58e0"),i=n("ed09");function c(e){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function u(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?u(Object(n),!0).forEach((function(t){s(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function s(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==c(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==c(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===c(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var p={setup:function(e,t){var n,c,u=t.emit,s=(null===(n=getApp().globalData.detect)||void 0===n||null===(c=n.env)||void 0===c?void 0:c.IS_PCWEIXIN)||!1,p=Object(r.default)(),f=p.highestPriorityDealer,d=void 0===f?{}:f,b=p.getIsHighestDealerMaintain,v=p.hasBind,m=p.isBrokerPluginEnable,g=Object(o.a)(d);return l(l({isMaintain:b(a.BULLETIN_TYPE.TRADE),isSupportBrokerPlugin:Object(i.computed)((function(){return m(d.value.code)&&!s&&v.value}))},g),{},{handleSetUserName:function(e){var t,n,r=(null==e||null===(t=e.detail)||void 0===t||null===(n=t.__args__)||void 0===n?void 0:n[0])||"";r.userName&&u("setUserName",r.userName)}})}},f=n("2877"),d=Object(f.a)(p,(function(){this.$createElement;this._self._c}),[],!1,null,"1c3a4b2c",null);t.a=d.exports},"92f8":function(e,t,n){n.r(t);var r=n("a34a"),o=n.n(r),a=n("b7e2"),i=n("ed09"),c=n("5fb0"),u=n.n(c),l=n("2f41"),s=n("e391"),p=n("653b"),f=n("d29c"),d=n("68a7"),b=n("45b3"),v=n("a060"),m=n("9051");function g(e,t,n,r,o,a,i){try{var c=e[a](i),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function h(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(e){g(a,r,o,i,c,"next",e)}function c(e){g(a,r,o,i,c,"throw",e)}i(void 0)}))}}var y=getApp().globalData,O={components:{account:function(){Promise.all([n.e("/pages/profileCom/wzq-profile-page/common/vendor"),n.e("/pages/profileCom/wzq-profile-page/Index")]).then(function(){return resolve(n("04b2"))}.bind(null,n)).catch(n.oe)},extraCom:function(){n.e("pages/profileCom/components/extraCom").then(function(){return resolve(n("6837"))}.bind(null,n)).catch(n.oe)},brokerUserName:l.a},props:{premoteMixin:{type:Object,default:function(){}}},setup:function(){var e,t,n=Object(i.getCurrentInstance)().proxy,r=(null===(e=y.detect)||void 0===e||null===(t=e.env)||void 0===t?void 0:t.IS_PCWEIXIN)||!1,a=Object(i.ref)({}),c=Object(i.ref)(""),l=Object(v.a)(),f=l.didAgreeUserAgreement,b=l.checkPrivacyAuth;Object(i.provide)("didAgreeUserAgreement",f),Object(i.provide)("onCheckUserAgreementStatus",b),n.onLoadFlag&&m.e.busEmit("growth-user.behavior.union",{type:"show"}),n.onLoadFlag=!0;var g=Object(i.ref)(null);Object(i.provide)("taskSelector",g);var O=Object(p.default)(),j=O.fetchData,S=O.hasBind,w=O.isTradeEnable;function x(){return(x=h(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u.a.get(!0,(function(e){a.value=e||{}}));case 3:e.next=8;break;case 5:e.prev=5,e.t0=e.catch(0);case 8:case"end":return e.stop()}}),e,null,[[0,5]])})))).apply(this,arguments)}!function(){x.apply(this,arguments)}();var P=Object(s.a)().toBrokerLogin;return Object(i.provide)("useMultiBrokerCardInfo",d.a),{userInfo:a,isPc:r,hasBind:S,userName:c,isTradeEnable:w,getTaskSelector:function(e){g.value=e},fetchData:j,toBrokerLogin:P,handleSetUserName:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";c.value=e}}},data:function(){return{useJumpDetail:s.a,isRendered:!1}},onPageShow:function(){var e=this;return h(o.a.mark((function t(){var n;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.preStr||(e.preStr=e.getMultiBrokerStr()),t.next=3,e.fetchData();case 3:Object(b.hasFixedPluginRender)()||(n=e.getMultiBrokerStr(),e.preStr!==n&&wx.reLaunch({url:"/pages/index/account/main"}));case 4:case"end":return t.stop()}}),t)})))()},onPageHide:function(){this.preStr=this.getMultiBrokerStr()},onShareAppMessage:function(){return{title:"你能用微信盯盘啦！",path:"/pages/index/index"}},onShareTimeline:function(){return null===a.a||void 0===a.a||a.a.reportMTAData({eventName:"xcx_share_timeline"}),{title:"你能用微信盯盘啦"}},methods:{handleComMounted:function(){this.isRendered=!0,this.$emit("mounted")},getMultiBrokerStr:function(){if(Object(b.hasFixedPluginRender)())return"";var e=Object(f.b)().multiBrokerRes,t="";try{t=JSON.stringify(e)}catch(e){t=""}return t},refreshUserCenterData:function(){var e=this;return h(o.a.mark((function t(){var n,r;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,null===(n=e.$refs)||void 0===n||null===(r=n.accountRef)||void 0===r?void 0:r.getUserCenterData();case 2:case"end":return t.stop()}}),t)})))()}}},j=n("2877"),S=Object(j.a)(O,(function(){this.$createElement;this._self._c}),[],!1,null,"6b689a60",null);t.default=S.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/profileCom/components/index-create-component",{"pages/profileCom/components/index-create-component":function(e,t,n){n("543d").createComponent(n("92f8"))}},[["pages/profileCom/components/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/components/index.js'});require("pages/profileCom/components/index.js");$gwx9_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_5 || [];
function gz$gwx9_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page _div data-v-60f5c536'])
Z([3,'__l'])
Z([3,'data-v-60f5c536'])
Z([3,'4e5e9d70-1'])
Z(z[1])
Z([3,'account-history data-v-60f5c536'])
Z([3,'4e5e9d70-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_5=true;
var x=['./pages/profileCom/history.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_5_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var oHC=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(cGC,oHC)
var lIC=_mz(z,'account-history',['bind:__l',4,'class',1,'vueId',2],[],e,s,gg)
_(cGC,lIC)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/history.wxml'] = [$gwx9_XC_5, './pages/profileCom/history.wxml'];else __wxAppCode__['pages/profileCom/history.wxml'] = $gwx9_XC_5( './pages/profileCom/history.wxml' );
	;__wxRoute = "pages/profileCom/history";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/history.js";define("pages/profileCom/history.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/profileCom/history"],{"208d":function(n,o,e){},"8b97":function(n,o,e){e.r(o),function(n){var o=e("6cdc");e.n(o),e("66fd"),n(e("c380").a)}.call(this,e("543d").createPage)},c380:function(n,o,e){var c={components:{AccountHistory:function(){e.e("/pages/profileCom/wzq-profile-page/history/mp").then(function(){return resolve(e("d2ad"))}.bind(null,e)).catch(e.oe)}}},t=(e("f809"),e("2877")),r=Object(t.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"60f5c536",null);o.a=r.exports},f809:function(n,o,e){var c=e("208d");e.n(c).a}},[["8b97","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/profileCom/history.js'});require("pages/profileCom/history.js");$gwx9_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_6 || [];
function gz$gwx9_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container _div data-v-7cc07a99'])
Z([3,'content-container mine show-page-main _div data-v-7cc07a99'])
Z([3,'__l'])
Z([3,'data-v-7cc07a99'])
Z([[7],[3,'premoteMixin']])
Z([[7],[3,'userName']])
Z([3,'b9b6b2a8-1'])
Z(z[2])
Z([3,'__e'])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^goLogin']],[[4],[[5],[[4],[[5],[1,'goLogin']]]]]]]]])
Z([[7],[3,'hasBind']])
Z([[2,'||'],[[2,'!'],[[7],[3,'isTradeEnable']]],[[7],[3,'isPc']]])
Z([[7],[3,'isDataFetch']])
Z([[7],[3,'mockTradeAsset']])
Z([3,'b9b6b2a8-2'])
Z([3,'profile-new-content-wrapper _div data-v-7cc07a99'])
Z(z[2])
Z([3,'data-v-7cc07a99 vue-ref'])
Z([[7],[3,'commonFuncDesc']])
Z([3,'commonFunc'])
Z(z[13])
Z([[7],[3,'myServiceArr']])
Z([3,'我的服务'])
Z([3,'b9b6b2a8-3'])
Z(z[2])
Z(z[3])
Z(z[19])
Z(z[13])
Z([[7],[3,'otherSettingArr']])
Z([3,'更多设置'])
Z([3,'b9b6b2a8-4'])
Z([[2,'&&'],[[7],[3,'userInfo']],[[2,'=='],[[6],[[7],[3,'userInfo']],[3,'subscribe']],[1,'0']]])
Z(z[2])
Z(z[3])
Z([[7],[3,'userInfo']])
Z([3,'b9b6b2a8-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_6=true;
var x=['./pages/profileCom/wzq-profile-page/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_6_1()
var tKC=_n('view')
_rz(z,tKC,'class',0,e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',1,e,s,gg)
var oNC=_mz(z,'header-info',['bind:__l',2,'class',1,'premoteMixin',2,'userName',3,'vueId',4],[],e,s,gg)
_(bMC,oNC)
var xOC=_mz(z,'account-banner',['bind:__l',7,'bind:goLogin',1,'class',2,'data-event-opts',3,'hasBind',4,'hideBrokerAccount',5,'isDataFetch',6,'mockTradeStr',7,'vueId',8],[],e,s,gg)
_(bMC,xOC)
var oPC=_n('view')
_rz(z,oPC,'class',16,e,s,gg)
var fQC=_mz(z,'common-func',['bind:__l',17,'class',1,'commonFuncDesc',2,'data-ref',3,'isDataFetch',4,'list',5,'title',6,'vueId',7],[],e,s,gg)
_(oPC,fQC)
var cRC=_mz(z,'common-func',['bind:__l',25,'class',1,'commonFuncDesc',2,'isDataFetch',3,'list',4,'title',5,'vueId',6],[],e,s,gg)
_(oPC,cRC)
_(bMC,oPC)
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,32,e,s,gg)){eLC.wxVkey=1
var hSC=_mz(z,'top-guide',['bind:__l',33,'class',1,'userInfo',2,'vueId',3],[],e,s,gg)
_(eLC,hSC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/Index.wxml'] = [$gwx9_XC_6, './pages/profileCom/wzq-profile-page/Index.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/Index.wxml'] = $gwx9_XC_6( './pages/profileCom/wzq-profile-page/Index.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/Index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/Index.js";define("pages/profileCom/wzq-profile-page/Index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/Index"],{"04b2":function(e,n,o){o.r(n);var t=o("a34a"),r=o.n(t),a=o("ed09"),c=o("260c"),i=o("22699"),p=o("769f");function u(e,n,o,t,r,a,c){try{var i=e[a](c),p=i.value}catch(e){return void o(e)}i.done?n(p):Promise.resolve(p).then(t,r)}var l={components:{AccountBanner:function(){Promise.all([o.e("/pages/profileCom/wzq-profile-page/common/vendor"),o.e("common/vendor"),o.e("/pages/profileCom/wzq-profile-page/components/accountBanner")]).then(function(){return resolve(o("b2b9"))}.bind(null,o)).catch(o.oe)},HeaderInfo:function(){Promise.all([o.e("/pages/profileCom/wzq-profile-page/common/vendor"),o.e("common/vendor"),o.e("/pages/profileCom/wzq-profile-page/components/header")]).then(function(){return resolve(o("ebd0"))}.bind(null,o)).catch(o.oe)},CommonFunc:function(){Promise.all([o.e("/pages/profileCom/wzq-profile-page/common/vendor"),o.e("common/vendor"),o.e("/pages/profileCom/wzq-profile-page/components/commonFunc/index")]).then(function(){return resolve(o("a5ed"))}.bind(null,o)).catch(o.oe)},TopGuide:function(){o.e("/pages/profileCom/wzq-profile-page/components/topGuide").then(function(){return resolve(o("f74c"))}.bind(null,o)).catch(o.oe)}},inject:{accoutTimeReporter:{default:null},stockBridge:{default:{}}},props:{userInfo:{type:Object,default:function(){return{}}},premoteMixin:{type:Object,default:function(){return{}}},hasBind:{type:Boolean,require:!0},isPc:{type:Boolean,default:!1},userName:{type:String,default:""},isTradeEnable:{type:Boolean,default:!0}},setup:function(e,n){var o,t=n.emit,l=Object(a.getCurrentInstance)().proxy||Object(a.getCurrentInstance)(),f=c.a.myServiceArr,s=c.a.otherSettingArr,m=Object(i.a)(),d=m.mockTradeAsset,g=m.commonFuncDesc,b=m.isDataFetch,h=m.getUserCenterData,v=Object(p.a)().initData;return t("getTaskSelector",l.$refs.commonFunc),Object(a.onMounted)((function(){t("mounted")})),Object(a.onActivated)((function(){v()})),(o=r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:h();case 1:case"end":return e.stop()}}),e)})),function(){var e=this,n=arguments;return new Promise((function(t,r){var a=o.apply(e,n);function c(e){u(a,t,r,c,i,"next",e)}function i(e){u(a,t,r,c,i,"throw",e)}c(void 0)}))})(),{myServiceArr:f,otherSettingArr:s,mockTradeAsset:d,commonFuncDesc:g,isDataFetch:b,goLogin:function(){t("goLogin")},getUserCenterData:h,fetchTradeData:v}},onPageShow:function(){this.fetchTradeData()}},f=(o("3d53"),o("2877")),s=Object(f.a)(l,(function(){this.$createElement;this._self._c}),[],!1,null,"7cc07a99",null);n.default=s.exports},"1fac":function(e,n,o){},"3d53":function(e,n,o){var t=o("1fac");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/Index-create-component",{"/pages/profileCom/wzq-profile-page/Index-create-component":function(e,n,o){o("543d").createComponent(o("04b2"))}},[["/pages/profileCom/wzq-profile-page/Index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/Index.js'});require("pages/profileCom/wzq-profile-page/Index.js");$gwx9_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_7 || [];
function gz$gwx9_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'currentImage']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_7=true;
var x=['./pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_7_1()
var cUC=_v()
_(r,cUC)
if(_oz(z,0,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'] = [$gwx9_XC_7, './pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/MarketIcon.wxml'] = $gwx9_XC_7( './pages/profileCom/wzq-profile-page/components/MarketIcon.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/MarketIcon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/MarketIcon.js";define("pages/profileCom/wzq-profile-page/components/MarketIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/MarketIcon"],{"66eb":function(e,t,n){n.r(t);var o=n("1aa6"),a={name:"MarketIcon",props:{market:{type:String,default:""},type:{type:String,default:""},scode:{type:String,default:""}},data:function(){return{currentImage:""}},watch:{market:function(){this.findImage()},type:function(){this.findImage()},scode:function(){this.findImage()}},created:function(){this.findImage()},methods:{findImage:function(){var e=Object(o.z)(this.formatMarket(this.market),this.type,this.scode);e&&(this.currentImage=e)},formatMarket:function(e){return{pt:"p"}[e]||e}}},c=(n("89f1"),n("2877")),r=Object(c.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"27dc6bd8",null);t.default=r.exports},"89f1":function(e,t,n){var o=n("cf3c");n.n(o).a},cf3c:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component",{"/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component":function(e,t,n){n("543d").createComponent(n("66eb"))}},[["/pages/profileCom/wzq-profile-page/components/MarketIcon-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/MarketIcon.js'});require("pages/profileCom/wzq-profile-page/components/MarketIcon.js");$gwx9_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_8 || [];
function gz$gwx9_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-banner _div data-v-438ecd4e'])
Z([[2,'!'],[[7],[3,'hideBrokerAccount']]])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-438ecd4e']],[1,'broker-content-wrapper']],[[2,'?:'],[[7],[3,'isAccountBind']],[[2,'+'],[1,'account-broker-bg-'],[[6],[[7],[3,'highestPriorityDealer']],[3,'code']]],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goBrokerAccount']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'accountMessage']])
Z(z[2])
Z([3,'mock-trade-wrapper _div data-v-438ecd4e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleMtClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'isDataFetch']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_8=true;
var x=['./pages/profileCom/wzq-profile-page/components/accountBanner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_8_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,1,e,s,gg)){aXC.wxVkey=1
var tYC=_mz(z,'view',['bindtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var eZC=_n('rich-text')
_rz(z,eZC,'nodes',5,e,s,gg)
_(tYC,eZC)
_(aXC,tYC)
}
var b1C=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,9,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(lWC,b1C)
aXC.wxXCkey=1
aXC.wxXCkey=3
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/accountBanner.wxml'] = [$gwx9_XC_8, './pages/profileCom/wzq-profile-page/components/accountBanner.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/accountBanner.wxml'] = $gwx9_XC_8( './pages/profileCom/wzq-profile-page/components/accountBanner.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/accountBanner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/accountBanner.js";define("pages/profileCom/wzq-profile-page/components/accountBanner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/accountBanner"],{"67a2":function(e,n,o){var t=o("7749");o.n(t).a},7749:function(e,n,o){},a05f:function(e,n,o){},b2b9:function(e,n,o){o.r(n);var t=o("a34a"),a=o.n(t),c=o("ed09"),r=o("769f"),i=o("706c"),u=o("260c"),p=o("5f03"),l=o("9051");function f(e,n,o,t,a,c,r){try{var i=e[c](r),u=i.value}catch(e){return void o(e)}i.done?n(u):Promise.resolve(u).then(t,a)}var s={props:{mode:{type:String,default:"normal"},message:{type:String,default:""},mockTradeStr:{type:String,default:""},isDataFetch:{type:Boolean,default:!1},hasBind:{type:Boolean,default:!1},hideBrokerAccount:{type:Boolean,default:!1}},setup:function(e,n){var o,t=n.emit,s=Object(i.a)().jumpDetail,m=Object(r.a)(),d=m.isAccountBind,g=m.highestPriorityDealer,b=m.initData,v=m.applyingList,h=m.verifyingList,k=m.failedList,y=Object(c.computed)((function(){if(!("mp"===l.e.ENV?d.value:e.hasBind))return"当前暂无可用交易账户";var n=g.value.name||"";return'当前交易账户：<span class="account-banner-broker-logo-'.concat(g.value.code).concat("mp"===l.e.ENV?" mp":"",'"></span>').concat(n)})),B=Object(c.computed)((function(){return v.value.length>0||h.value.length>0||k.value.length>0?"有账户开户中":d.value?"查看全部":""}));return(o=a.a.mark((function e(){return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:b();case 1:case"end":return e.stop()}}),e)})),function(){var e=this,n=arguments;return new Promise((function(t,a){var c=o.apply(e,n);function r(e){f(c,t,a,r,i,"next",e)}function i(e){f(c,t,a,r,i,"throw",e)}r(void 0)}))})(),{highestPriorityDealer:g,isAccountBind:d,accountMessage:y,accountStatus:B,handleMtClick:function(){l.e.report("profile.accountbanner-mocktrade.click"),s(u.a.MOCKTRADE_CONFIG)},goBrokerAccount:function(){B.value&&(p.a.routeTo({name:"brokerAccount"}),l.e.report("profile.accountbanner-broker.click"))},goApplyIndex:function(){p.a.routeTo({name:"ApplyIndex"}),l.e.report("profile.accountbanner-apply.click")},goLogin:function(){t("goLogin"),l.e.report("profile.accountbanner-login.click")}}}},m=(o("67a2"),o("d3bf"),o("2877")),d=Object(m.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"438ecd4e",null);n.default=d.exports},d3bf:function(e,n,o){var t=o("a05f");o.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/accountBanner-create-component",{"/pages/profileCom/wzq-profile-page/components/accountBanner-create-component":function(e,n,o){o("543d").createComponent(o("b2b9"))}},[["/pages/profileCom/wzq-profile-page/components/accountBanner-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/accountBanner.js'});require("pages/profileCom/wzq-profile-page/components/accountBanner.js");$gwx9_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_9 || [];
function gz$gwx9_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_9=true;
var x=['./pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.wxml'] = [$gwx9_XC_9, './pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.wxml'] = $gwx9_XC_9( './pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/addBrokerAccountCard";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.js";define("pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard"],{"9a60":function(e,o,c){c.r(o);var n={methods:{clickHandle:function(){this.$emit("click")}}},a=(c("a454"),c("2877")),p=Object(a.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"4cd57e82",null);o.default=p.exports},a454:function(e,o,c){var n=c("c92c");c.n(n).a},c92c:function(e,o,c){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard-create-component",{"/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard-create-component":function(e,o,c){c("543d").createComponent(c("9a60"))}},[["/pages/profileCom/wzq-profile-page/components/addBrokerAccountCard-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.js'});require("pages/profileCom/wzq-profile-page/components/addBrokerAccountCard.js");$gwx9_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_10 || [];
function gz$gwx9_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[0])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-fe386ab2']],[1,'basket-item']],[[2,'?:'],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'order_type']],[1,0]],[1,'pure-type'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goBasketDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'data']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'order_type']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_10=true;
var x=['./pages/profileCom/wzq-profile-page/components/basketHistoryBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_10_1()
var f5C=_v()
_(r,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],o8C,h7C,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,7,o8C,h7C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
_(c9C,lAD)
return c9C
}
f5C.wxXCkey=2
_2z(z,2,c6C,e,s,gg,f5C,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryBlock.wxml'] = [$gwx9_XC_10, './pages/profileCom/wzq-profile-page/components/basketHistoryBlock.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryBlock.wxml'] = $gwx9_XC_10( './pages/profileCom/wzq-profile-page/components/basketHistoryBlock.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/basketHistoryBlock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/basketHistoryBlock.js";define("pages/profileCom/wzq-profile-page/components/basketHistoryBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/basketHistoryBlock"],{"6aefa":function(e,o,t){t.r(o);var a=t("5f03"),n=t("9051"),r={props:{title:{type:String,default:""},data:{type:Array,default:function(){return[]}}},data:function(){return{}},methods:{getZdpClass:function(e){return e>0?"rise":e<0?"drop":"equal"},goBasketDetail:function(e){n.e.report("history.basket_list_detail.click");var o=e.symbol;a.a.routeTo({name:"stockbasket_detail",query:{gdId:o}})}}},p=(t("dd401"),t("2877")),s=Object(p.a)(r,(function(){var e=this,o=(e.$createElement,e._self._c,e.__map(e.data,(function(o,t){return{$orig:e.__get_orig(o),m0:0===o.order_type?e.getZdpClass(o.zdf):null,m1:0===o.order_type?e.getZdpClass(o.month_zdf):null}})));e.$mp.data=Object.assign({},{$root:{l0:o}})}),[],!1,null,"fe386ab2",null);o.default=s.exports},bd96:function(e,o,t){},dd401:function(e,o,t){var a=t("bd96");t.n(a).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/basketHistoryBlock-create-component",{"/pages/profileCom/wzq-profile-page/components/basketHistoryBlock-create-component":function(e,o,t){t("543d").createComponent(t("6aefa"))}},[["/pages/profileCom/wzq-profile-page/components/basketHistoryBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/basketHistoryBlock.js'});require("pages/profileCom/wzq-profile-page/components/basketHistoryBlock.js");$gwx9_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_11 || [];
function gz$gwx9_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'basket-history-wrapper _div data-v-f35d56da'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'basketData']])
Z([3,'timeString'])
Z([3,'__l'])
Z([3,'history-wrapper listRef data-v-f35d56da vue-ref-in-for'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([3,'listRef'])
Z([[6],[[7],[3,'item']],[3,'timeString']])
Z(z[9])
Z([[2,'+'],[1,'7b104caa-1-'],[[7],[3,'__i0__']]])
Z([[7],[3,'showEmpty']])
Z(z[5])
Z([3,'data-v-f35d56da'])
Z([3,'7b104caa-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_11=true;
var x=['./pages/profileCom/wzq-profile-page/components/basketHistoryList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_11_1()
var eDD=_n('view')
_rz(z,eDD,'class',0,e,s,gg)
var oFD=_v()
_(eDD,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_mz(z,'basket-history-block',['bind:__l',5,'class',1,'data',2,'data-ref',3,'id',4,'title',5,'vueId',6],[],fID,oHD,gg)
_(cJD,oLD)
return cJD
}
oFD.wxXCkey=4
_2z(z,3,xGD,e,s,gg,oFD,'item','__i0__','timeString')
var bED=_v()
_(eDD,bED)
if(_oz(z,12,e,s,gg)){bED.wxVkey=1
var cMD=_mz(z,'empty-show',['bind:__l',13,'class',1,'vueId',2],[],e,s,gg)
_(bED,cMD)
}
bED.wxXCkey=1
bED.wxXCkey=3
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryList.wxml'] = [$gwx9_XC_11, './pages/profileCom/wzq-profile-page/components/basketHistoryList.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/basketHistoryList.wxml'] = $gwx9_XC_11( './pages/profileCom/wzq-profile-page/components/basketHistoryList.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/basketHistoryList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/basketHistoryList.js";define("pages/profileCom/wzq-profile-page/components/basketHistoryList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/basketHistoryList"],{"20ac":function(e,t,n){n.r(t);var r=n("a34a"),o=n.n(r),a=n("9051"),i=n("2a0d"),c=n("57fb"),u=n("e9d8"),s=n("ed09"),f=n("31ef");function l(e){return function(e){if(Array.isArray(e))return p(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return p(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return p(e,t)}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function h(e,t,n,r,o,a,i){try{var c=e[a](i),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function m(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(e){h(a,r,o,i,c,"next",e)}function c(e){h(a,r,o,i,c,"throw",e)}i(void 0)}))}}var b,d,v=null,y={components:{BasketHistoryBlock:function(){Promise.all([n.e("common/vendor"),n.e("/pages/profileCom/wzq-profile-page/components/basketHistoryBlock")]).then(function(){return resolve(n("6aefa"))}.bind(null,n)).catch(n.oe)},EmptyShow:function(){n.e("/pages/profileCom/wzq-profile-page/components/emptyShow").then(function(){return resolve(n("1ad1"))}.bind(null,n)).catch(n.oe)}},props:{},setup:function(e,t){var n=t.emit,r=0,p=!0,h=!1,y=Object(s.ref)([]),g=Object(s.computed)((function(){return 0===y.value.length})),k=Object(s.getCurrentInstance)().proxy||Object(s.getCurrentInstance)();function w(e){return q.apply(this,arguments)}function q(){return(q=m(o.a.mark((function e(t){var c,s,f,m,b,v;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t){r=0,p=!0;try{clearTimeout(d),x()}catch(e){}}if(!h){e.next=4;break}return e.abrupt("return",!1);case 4:return h=!0,e.next=7,i.b.queryMyHistory(i.a.basket,r,20);case 7:if(0!==(c=e.sent).retcode){e.next=22;break}if(f=c.has_more,m=c.offset_time,b=c.stock_order_records,f||n("loadAll","basket",0===b.length),0!==b.length){e.next=14;break}return h=!1,e.abrupt("return",!0);case 14:return v=Object(u.b)(b),r&&Object(u.c)(y.value,v),t&&(y.value=[]),(s=y.value).splice.apply(s,[y.value.length,0].concat(l(v))),p=f,r=m,h=!1,e.abrupt("return",!p);case 22:h=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3}),e.next=31;break;case 26:e.prev=26,e.t0=e.catch(0),h=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3});case 31:case"end":return e.stop()}}),e,null,[[0,26]])})))).apply(this,arguments)}function x(){return O.apply(this,arguments)}function O(){return(O=m(o.a.mark((function e(){var t,n,r,a,i,c,s,f,l,p;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,b.getMarketState({market:0},{needProcess:!0});case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0="";case 5:if(i=e.t0,c=((null==i||null===(t=i.split)||void 0===t?void 0:t.call(i,"|"))||[]).map((function(e){return e.split("_")})),s=c.filter((function(e){return"NEWSH"===e[0]})),f=c.filter((function(e){return"NEWHK"===e[0]})),l=c.filter((function(e){return"NEWUS"===e[0]})),(p="open"===(null==s||null===(n=s[0])||void 0===n?void 0:n[1])||"open"===(null==f||null===(r=f[0])||void 0===r?void 0:r[1])||"open"===(null==l||null===(a=l[0])||void 0===a?void 0:a[1]))&&Object(u.a)(k,"listRef",j),p){e.next=14;break}return e.abrupt("return");case 14:d=setTimeout((function(){x(),clearTimeout(d)}),5e3);case 15:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function j(e){return C.apply(this,arguments)}function C(){return(C=m(o.a.mark((function e(t){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:y.value.filter((function(e){return t.includes(e.timeString)})).forEach(function(){var e=m(o.a.mark((function e(t){var n,r,a,i,c,u,s;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,r=n.map((function(e){return e.symbol})),a={ids:r.join(",")},e.next=5,v.getBasketSummary(a);case 5:i=e.sent,c=i.data,u=c.list,s=void 0===u?[]:u,n.forEach((function(e,t){var n,r,o,a,i=null===(n=s[t])||void 0===n||null===(r=n.ranking)||void 0===r?void 0:r.avgChangePct,c=null===(o=s[t])||void 0===o||null===(a=o.ranking)||void 0===a?void 0:a.accChangePct1M;i&&S(e,"zdf",parseFloat(i)>0?"+".concat(i):i),c&&S(e,"month_zdf",parseFloat(c)>0?"+".concat(c):c)}));case 9:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}());case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function S(e,t,n){y.value.filter((function(t){return t.data.find((function(t){return t.symbol===e.symbol}))})).forEach((function(r){null!=r&&r.data&&r.data.filter((function(t){return t.symbol===e.symbol})).forEach((function(e){e[t]=n}))}))}return b||(b=new c.c((function(e){return a.e.request(e,"GET")}))),v||(v=new f.a(a.e)),m(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:w(),a.e.report("history.basket_list.brow");case 2:case"end":return e.stop()}}),e)})))(),Object(s.onMounted)((function(){x()})),Object(s.onActivated)((function(){x()})),Object(s.onDeactivated)((function(){clearTimeout(d)})),Object(s.onBeforeUnmount)((function(){clearTimeout(d)})),{basketData:y,loadMore:w,showEmpty:g,getTradeTime:x}},onPageShow:function(){this.getTradeTime()},onPageHide:function(){clearTimeout(d)}},g=(n("4243"),n("2877")),k=Object(g.a)(y,(function(){this.$createElement;this._self._c}),[],!1,null,"f35d56da",null);t.default=k.exports},"31ef":function(e,t,n){n.d(t,"a",(function(){return v}));var r=n("a34a"),o=n.n(r),a=n("4e1b");function i(e){return(i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function c(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function u(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?c(Object(n),!0).forEach((function(t){s(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):c(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function s(e,t,n){return(t=h(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function f(e,t,n,r,o,a,i){try{var c=e[a](i),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function l(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(e){f(a,r,o,i,c,"next",e)}function c(e){f(a,r,o,i,c,"throw",e)}i(void 0)}))}}function p(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,h(r.key),r)}}function h(e){var t=function(e,t){if("object"!==i(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==i(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===i(t)?t:String(t)}var m="https://proxy.finance.qq.com",b="https://proxy.finance.qq.com/cgi/cgi-bin",d="https://snp.tenpay.com",v=function(){function e(t){if(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e),!t||!t.request)throw new Error("必须传入hqBridge对象，且该对象必须包含request方法");this.hqBridge=t,this.request=t.request}return function(e,t,n){t&&p(e.prototype,t),n&&p(e,n),Object.defineProperty(e,"prototype",{writable:!1})}(e,[{key:"getUserInfo",value:function(){var e={};return"mp"===this.hqBridge.ENV?e={app:"wzqxcx",appid:"wx4ffb369b6881ee5e",openid:a.a.getItem("_qluin"),fskey:a.a.getItem("_qlskey"),check:11}:-1!==["wzq_light","wzq"].indexOf(this.hqBridge.ENV)&&(e={appid:"wx9cf8c670ebd68ce4",openid:this.hqBridge.getCookie("wzq_qluin"),fskey:this.hqBridge.getCookie("wzq_qlskey"),check:11}),e}},{key:"getBasketDiscover",value:(t=l(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/discover"),"get",u(u({},n),t),{forceCallback:!0}));case 2:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)})},{key:"getBasketRank",value:function(){var e=l(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/rank"),"get",u(u({},n),t),{forceCallback:!0}));case 2:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"getBasketDetail",value:function(){var e=l(o.a.mark((function e(){var t,n,r=arguments;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=r.length>0&&void 0!==r[0]?r[0]:{},n=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/detail"),"get",u(u({},n),t),{forceCallback:!0}));case 3:case"end":return e.stop()}}),e,this)})));return function(){return e.apply(this,arguments)}}()},{key:"getBasketSummary",value:function(){var e=l(o.a.mark((function e(t){var n,r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={ranking_count:2,field_mode:"summary2",with_column:"firstpage"},r=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/summary"),"get",u(u(u({},r),n),t),{forceCallback:!0}));case 3:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"getBasketIndex",value:function(){var e=l(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/index"),"get",u(u({},n),t),{forceCallback:!0}));case 2:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"updateBasketWatched",value:function(){var e=l(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),e.abrupt("return",this.request("".concat(m,"/newstock/stockapp/Updstock/operseq"),"get",u(u({},n),t),{forceCallback:!0}));case 2:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"getIndexCommentColumn",value:function(){var e=l(o.a.mark((function e(t){var n;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),e.abrupt("return",this.request("".concat(m,"/group/newstockgroup/comment/indexCommentColumn"),"get",u(u({},n),t),{forceCallback:!0}));case 2:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"getNewsColumn",value:function(){var e=l(o.a.mark((function e(t){var n,r,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.getUserInfo(),r=u(u(u({},n),t),{},{check:12,addWzqSign:!0}),"mp"===this.hqBridge.ENV?r=u(u({},r),{},{appid:"wzqxcx",signkey:"68cae00479351606086e78d754042961"}):"wzq_light"===this.hqBridge.ENV&&(r=u(u({},r),{},{appid:"mini_h5",signkey:"5b566bb10c9999cf25c8e53127c075f4"})),a="".concat(d,"/cgi-bin/snpgw_column_watchlist.fcgi?"),e.abrupt("return",this.request(a,"post",r,{forceCallback:!0}));case 5:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}()},{key:"getBasketUpdateHistory",value:function(){var e=l(o.a.mark((function e(){var t,n,r=arguments;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=r.length>0&&void 0!==r[0]?r[0]:{},n=this.getUserInfo(),e.abrupt("return",this.request("".concat(b,"/watchlist/records"),"get",u(u({},n),t),{forceCallback:!0}));case 3:case"end":return e.stop()}}),e,this)})));return function(){return e.apply(this,arguments)}}()}]),e;var t}()},4243:function(e,t,n){var r=n("d730");n.n(r).a},d730:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/basketHistoryList-create-component",{"/pages/profileCom/wzq-profile-page/components/basketHistoryList-create-component":function(e,t,n){n("543d").createComponent(n("20ac"))}},[["/pages/profileCom/wzq-profile-page/components/basketHistoryList-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/basketHistoryList.js'});require("pages/profileCom/wzq-profile-page/components/basketHistoryList.js");$gwx9_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_12 || [];
function gz$gwx9_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-1f3f2a9c']],[1,'container']],[[2,'+'],[1,'container-'],[[7],[3,'brokerCode']]]]])
Z([[7],[3,'isCurrentBroker']])
Z([3,'__e'])
Z([3,'broker-info _div data-v-1f3f2a9c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickTopHandle']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'showCorTag']])
Z([3,'oper-wrap _div data-v-1f3f2a9c'])
Z([[2,'||'],[[6],[[7],[3,'TYPE_TEXT']],[[7],[3,'type']]],[1,'']])
Z([[7],[3,'showDetailBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_12=true;
var x=['./pages/profileCom/wzq-profile-page/components/brokerUnbindCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_12_1()
var lOD=_n('view')
_rz(z,lOD,'class',0,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,1,e,s,gg)){aPD.wxVkey=1
}
var tQD=_mz(z,'view',['bindtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,5,e,s,gg)){eRD.wxVkey=1
}
eRD.wxXCkey=1
_(lOD,tQD)
var bSD=_n('view')
_rz(z,bSD,'class',6,e,s,gg)
var xUD=_n('rich-text')
_rz(z,xUD,'nodes',7,e,s,gg)
_(bSD,xUD)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,8,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
_(lOD,bSD)
aPD.wxXCkey=1
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/brokerUnbindCard.wxml'] = [$gwx9_XC_12, './pages/profileCom/wzq-profile-page/components/brokerUnbindCard.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/brokerUnbindCard.wxml'] = $gwx9_XC_12( './pages/profileCom/wzq-profile-page/components/brokerUnbindCard.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/brokerUnbindCard";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/brokerUnbindCard.js";define("pages/profileCom/wzq-profile-page/components/brokerUnbindCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/brokerUnbindCard"],{"01c8":function(e,o,n){var r=n("3e54");n.n(r).a},"3e54":function(e,o,n){},"74d0":function(e,o,n){n.r(o);var r=n("ed09"),t=n("de36");function a(e){return(a="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function i(e,o,n){return(o=function(e){var o=function(e,o){if("object"!==a(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,o||"default");if("object"!==a(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===o?String:Number)(e)}(e,"string");return"symbol"===a(o)?o:String(o)}(o))in e?Object.defineProperty(e,o,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[o]=n,e}n("9051");var l={props:{type:{type:String,default:"init"},isCurrentBroker:{type:Boolean,default:!1},broker:{type:Object,default:function(){return{}}}},setup:function(e,o){var n,a,l,u=o.emit,c=(i(n={},t.a.maintain,"券商维护中，数据暂未同步"),i(n,t.a.continue,"您还未完成开户"),i(n,t.a.verify,"您的资料在审核中，请耐心等待"),i(n,t.a.recover,'您的资料审核<span style="color: #E63535">未通过</span>，需重新提交'),i(n,t.a.unsupport,"该券商暂不支持展示，请前往交易页"),i(n,t.a.oem,"该券商暂不支持展示，请前往交易页"),i(n,t.a.loadfail,"数据加载失败，请稍候重试"),i(n,t.a.init,""),n),p=(i(a={},t.a.continue,"继续开户"),i(a,t.a.recover,"去查看"),i(a,t.a.unsupport,"去查看"),i(a,t.a.oem,"去查看"),i(a,t.a.loadfail,"去查看"),i(a,t.a.verify,"去查看"),a),f=(i(l={},t.a.continue,"normal"),i(l,t.a.recover,"normal"),i(l,t.a.unsupport,"normal"),i(l,t.a.oem,"normal"),i(l,t.a.loadfail,"normal"),i(l,t.a.verify,"normal"),l),m=[t.a.oem,t.a.continue,t.a.unsupport,t.a.recover,t.a.loadfail,t.a.verify],s=[t.a.oem,t.a.unsupport,t.a.loadfail];return{platform:"mp",showCorTag:!1,showDetailBtn:Object(r.computed)((function(){return m.includes(e.type)})),brokerName:Object(r.computed)((function(){var o;return(null===(o=e.broker)||void 0===o?void 0:o.name)||""})),brokerCode:Object(r.computed)((function(){var o;return(null===(o=e.broker)||void 0===o?void 0:o.code)||""})),TYPE_TEXT:c,BTN_TEXT:p,BTN_STYLE:f,clickDetailHandle:function(){u("clickDetailBtn")},clickTopHandle:function(){s.includes(e.type)&&u("clickTop")}}}},u=(n("01c8"),n("2877")),c=Object(u.a)(l,(function(){this.$createElement;this._self._c}),[],!1,null,"1f3f2a9c",null);o.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/brokerUnbindCard-create-component",{"/pages/profileCom/wzq-profile-page/components/brokerUnbindCard-create-component":function(e,o,n){n("543d").createComponent(n("74d0"))}},[["/pages/profileCom/wzq-profile-page/components/brokerUnbindCard-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/brokerUnbindCard.js'});require("pages/profileCom/wzq-profile-page/components/brokerUnbindCard.js");$gwx9_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_13 || [];
function gz$gwx9_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-47fe6076']],[1,'vue-ref-in-for']],[1,'common-func-item-wrapper']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'class']],[[6],[[7],[3,'item']],[3,'class']],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[2,'+'],[[2,'+'],[1,'list.'],[[7],[3,'index']]],[1,'']]]]]]]]]]]])
Z([[2,'+'],[1,'func-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[2,'&&'],[[7],[3,'isDataFetch']],[[6],[[7],[3,'commonFuncDesc']],[[6],[[7],[3,'item']],[3,'id']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_13=true;
var x=['./pages/profileCom/wzq-profile-page/components/commonFunc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_13_1()
var fWD=_v()
_(r,fWD)
var cXD=function(oZD,hYD,c1D,gg){
var l3D=_mz(z,'view',['bindtap',3,'class',1,'data-event-opts',2,'data-ref',3],[],oZD,hYD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,7,oZD,hYD,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
_(c1D,l3D)
return c1D
}
fWD.wxXCkey=2
_2z(z,2,cXD,e,s,gg,fWD,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/commonFunc/index.wxml'] = [$gwx9_XC_13, './pages/profileCom/wzq-profile-page/components/commonFunc/index.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/commonFunc/index.wxml'] = $gwx9_XC_13( './pages/profileCom/wzq-profile-page/components/commonFunc/index.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/commonFunc/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/commonFunc/index.js";define("pages/profileCom/wzq-profile-page/components/commonFunc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/commonFunc/index"],{"5d88":function(e,o,n){var t=n("f296");n.n(t).a},a5ed:function(e,o,n){n.r(o);var t=n("ed09"),c=n("9051"),p=n("706c"),a={props:{list:{type:Array,required:!0},title:{type:String,default:"我的服务"},commonFuncDesc:{type:Object,default:function(){return{}}},isDataFetch:{type:Boolean,default:!1}},setup:function(){var e=Object(p.a)().jumpDetail;return Object(t.onMounted)((function(){c.e.report("base.new_profile.commonfunc_module_brow")})),{goDetail:function(o,n){e(o,n)}}}},r=(n("5d88"),n("2877")),i=Object(r.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"47fe6076",null);o.default=i.exports},f296:function(e,o,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/commonFunc/index-create-component",{"/pages/profileCom/wzq-profile-page/components/commonFunc/index-create-component":function(e,o,n){n("543d").createComponent(n("a5ed"))}},[["/pages/profileCom/wzq-profile-page/components/commonFunc/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/commonFunc/index.js'});require("pages/profileCom/wzq-profile-page/components/commonFunc/index.js");$gwx9_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_14 || [];
function gz$gwx9_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_14=true;
var x=['./pages/profileCom/wzq-profile-page/components/emptyShow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/emptyShow.wxml'] = [$gwx9_XC_14, './pages/profileCom/wzq-profile-page/components/emptyShow.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/emptyShow.wxml'] = $gwx9_XC_14( './pages/profileCom/wzq-profile-page/components/emptyShow.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/emptyShow";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/emptyShow.js";define("pages/profileCom/wzq-profile-page/components/emptyShow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/emptyShow"],{"1ad1":function(e,o,p){p.r(o);var n={},a=(p("e5a4"),p("2877")),t=Object(a.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"723c9285",null);o.default=t.exports},5243:function(e,o,p){},e5a4:function(e,o,p){var n=p("5243");p.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/emptyShow-create-component",{"/pages/profileCom/wzq-profile-page/components/emptyShow-create-component":function(e,o,p){p("543d").createComponent(p("1ad1"))}},[["/pages/profileCom/wzq-profile-page/components/emptyShow-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/emptyShow.js'});require("pages/profileCom/wzq-profile-page/components/emptyShow.js");$gwx9_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_15 || [];
function gz$gwx9_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'message-box-warpper _div data-v-17f0799e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleMessageClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z([[4],[[5],[[5],[[5],[1,'profile-redpoint']],[1,'data-v-17f0799e']],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'stockBridge']],[3,'ENV']],[1,'mp']],[1,'profile-redpoint-h5'],[1,'']]]])
Z([[6],[[7],[3,'premoteMixin']],[3,'RedPoint']])
Z([3,'prorfile-page-message-redpoint'])
Z([3,'373e5438-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_15=true;
var x=['./pages/profileCom/wzq-profile-page/components/header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_15_1()
var b7D=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var o8D=_mz(z,'qianji-red-point-placeholder',['bind:__l',3,'class',1,'minaredpoint',2,'name',3,'vueId',4],[],e,s,gg)
_(b7D,o8D)
_(r,b7D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/header.wxml'] = [$gwx9_XC_15, './pages/profileCom/wzq-profile-page/components/header.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/header.wxml'] = $gwx9_XC_15( './pages/profileCom/wzq-profile-page/components/header.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/header";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/header.js";define("pages/profileCom/wzq-profile-page/components/header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/header"],{"135a":function(e,o,n){},ebd0:function(e,o,n){n.r(o);var t=n("260c"),a=n("706c"),c=n("ed09"),p={components:{qianjiRedPointPlaceholder:function(){n.e("/pages/asyncCom/st-act-premotes/src/components/delivery/RedPoint/qianjiRedPointPlaceHolderMp").then(function(){return resolve(n("ab7a"))}.bind(null,n)).catch(n.oe)}},options:{styleIsolation:"shared"},props:{userName:{type:String,default:""},premoteMixin:{type:Object,default:function(){return{}}}},setup:function(){var e=Object(a.a)().jumpDetail;return{handleMessageClick:function(){e(t.a.NEW_MESSAGE_CONFIG)},stockBridge:Object(c.inject)("stockBridge")}}},r=(n("f1bb"),n("2877")),i=Object(r.a)(p,(function(){this.$createElement;this._self._c}),[],!1,null,"17f0799e",null);o.default=i.exports},f1bb:function(e,o,n){var t=n("135a");n.n(t).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/header-create-component",{"/pages/profileCom/wzq-profile-page/components/header-create-component":function(e,o,n){n("543d").createComponent(n("ebd0"))}},[["/pages/profileCom/wzq-profile-page/components/header-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/header.js'});require("pages/profileCom/wzq-profile-page/components/header.js");$gwx9_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_16 || [];
function gz$gwx9_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_16=true;
var x=['./pages/profileCom/wzq-profile-page/components/historyTab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/historyTab.wxml'] = [$gwx9_XC_16, './pages/profileCom/wzq-profile-page/components/historyTab.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/historyTab.wxml'] = $gwx9_XC_16( './pages/profileCom/wzq-profile-page/components/historyTab.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/historyTab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/historyTab.js";define("pages/profileCom/wzq-profile-page/components/historyTab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/historyTab"],{"9eea":function(e,o,n){var a=n("cbb9");n.n(a).a},cbb9:function(e,o,n){},e3bb:function(e,o,n){n.r(o);var a=["个股","股单","资讯"],t={props:{curIndex:{type:Number,default:0}},data:function(){return{HISTORY_TAB:a}},methods:{clickTab:function(e){this.$emit("clickTab",e)}}},p=(n("9eea"),n("2877")),c=Object(p.a)(t,(function(){this.$createElement;this._self._c}),[],!1,null,"26a0ceaa",null);o.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/historyTab-create-component",{"/pages/profileCom/wzq-profile-page/components/historyTab-create-component":function(e,o,n){n("543d").createComponent(n("e3bb"))}},[["/pages/profileCom/wzq-profile-page/components/historyTab-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/historyTab.js'});require("pages/profileCom/wzq-profile-page/components/historyTab.js");$gwx9_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_17 || [];
function gz$gwx9_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_17=true;
var x=['./pages/profileCom/wzq-profile-page/components/newsHistoryBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryBlock.wxml'] = [$gwx9_XC_17, './pages/profileCom/wzq-profile-page/components/newsHistoryBlock.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryBlock.wxml'] = $gwx9_XC_17( './pages/profileCom/wzq-profile-page/components/newsHistoryBlock.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/newsHistoryBlock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/newsHistoryBlock.js";define("pages/profileCom/wzq-profile-page/components/newsHistoryBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var e,o,i,a,r,c,u=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper");require("../common/vendor.js"),e=Object.defineProperty,o=Object.getOwnPropertySymbols,i=Object.prototype.hasOwnProperty,a=Object.prototype.propertyIsEnumerable,r=function(n,t,o){return t in n?e(n,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[t]=o},c=function(n,t){for(var e in t||(t={}))i.call(t,e)&&r(n,e,t[e]);if(o){var c,s=u(o(t));try{for(s.s();!(c=s.n()).done;)e=c.value,a.call(t,e)&&r(n,e,t[e])}catch(n){s.e(n)}finally{s.f()}}return n},(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/newsHistoryBlock"],{2693:function(n,t,e){var o={};e.r(o),e.d(o,"navigateToNewsDetail",(function(){return P})),e.d(o,"navigateToNewsSubject",(function(){return O})),e.d(o,"navigateToLiveDetail",(function(){return j})),e.d(o,"navigateToVideoDetail",(function(){return C})),e.d(o,"navigateToMorningReport",(function(){return D})),e.d(o,"navigateToLiveCalendar",(function(){return N})),e.d(o,"navigateToTrade",(function(){return B})),e.d(o,"navigateToStockDetail",(function(){return q})),e.d(o,"navigateToRelatedEtf",(function(){return A})),e.d(o,"hasBindBrokerAccount",(function(){return I})),e.d(o,"getStorageSync",(function(){return E})),e.d(o,"setStorageSync",(function(){return L})),e.d(o,"loadingBar",(function(){return z})),e.d(o,"setNavigationBarTitle",(function(){return M})),e.d(o,"showToast",(function(){return R})),e.d(o,"isStockCodeSupport",(function(){return _})),e.d(o,"navigateToAIFinancialReport",(function(){return H}));var i=e("a34a"),a=e.n(i),r=function(n){var t=[],e=function(e){var o=n[e];o.constructor===Array?o.forEach((function(n){t.push("".concat(e,"=").concat(n))})):t.push("".concat(e,"=").concat(o))};for(var o in n)e(o);return t.join("&")};function c(n){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(n){return typeof n}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n})(n)}var u=["instance","id","title"],s=["instance","id","title"],l=["instance","id"],w=["instance","id"],p=["instance","id"],d=["stockMarket","stockCode","instance"],f=["symbol","stockCode","stockMarket","stockName","instance"],g=["symbol","stockType","stockName","instance"],v=["instance","title"],m=["instance","id","title"];function y(n,t){var e=Object.keys(n);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(n);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(n,t).enumerable}))),e.push.apply(e,o)}return e}function b(n){for(var t=1;t<arguments.length;t++){var e=null!=arguments[t]?arguments[t]:{};t%2?y(Object(e),!0).forEach((function(t){x(n,t,e[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(e)):y(Object(e)).forEach((function(t){Object.defineProperty(n,t,Object.getOwnPropertyDescriptor(e,t))}))}return n}function x(n,t,e){return(t=function(n){var t=function(n,t){if("object"!==c(n)||null===n)return n;var e=n[Symbol.toPrimitive];if(void 0!==e){var o=e.call(n,t||"default");if("object"!==c(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(n)}(n,"string");return"symbol"===c(t)?t:String(t)}(t))in n?Object.defineProperty(n,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):n[t]=e,n}function T(n,t,e,o,i,a,r){try{var c=n[a](r),u=c.value}catch(n){return void e(n)}c.done?t(u):Promise.resolve(u).then(o,i)}function h(n,t){if(null==n)return{};var e,o,i=function(n,t){if(null==n)return{};var e,o,i={},a=Object.keys(n);for(o=0;o<a.length;o++)e=a[o],!(t.indexOf(e)>=0)&&(i[e]=n[e]);return i}(n,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(n);for(o=0;o<a.length;o++)e=a[o],!(t.indexOf(e)>=0)&&Object.prototype.propertyIsEnumerable.call(n,e)&&(i[e]=n[e])}return i}var k,S=function(n){return n&&n.useBroker?n.useBroker:getApp().globalData.brokerUtils},P=function(n){n.instance;var t=n.id,e=(n.title,h(n,u)),o=r(e),i={url:"/pages/newsCon/newsDetail/main?id=".concat(t).concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},O=function(n){n.instance;var t=n.id,e=(n.title,h(n,s)),o=r(e),i={url:"/pages/newsCon/topic/main?id=".concat(t).concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},j=function(n){n.instance;var t=n.id,e=h(n,l),o=r(e),i={url:"/pages/live/liveDetail?id=".concat(t).concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},C=function(n){n.instance;var t=n.id,e=h(n,w),o=r(e),i={url:"/pages/newsCon/video/videoDetail?newsId=".concat(t).concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},D=function(n){n.instance;var t=n.id,e=h(n,p),o=r(e),i={url:"/pages/report/morning/main?id=".concat(t,"&articleStyle=card&subtype=morningreportcard").concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},N=function(n){var t=n.date||Date.now(),e="https://wzq.tenpay.com/mp/v2/index.html#/information/liveCombine?id=LC2022122300000000000000&date=".concat(t),o={url:"/pages/additional/webview/index?url=".concat(encodeURIComponent(e))};wx&&wx.navigateTo?wx.navigateTo(o):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(o)},B=(k=function(n){return function(){var t=this,e=arguments;return new Promise((function(o,i){var a=n.apply(t,e);function r(n){T(a,o,i,r,c,"next",n)}function c(n){T(a,o,i,r,c,"throw",n)}r(void 0)}))}}(a.a.mark((function n(t){var e,o,i,r,c;return a.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:e=t.stockMarket,o=t.stockCode,i=t.instance,r=h(t,d),(c=S(i))&&c.navigateToTrade({name:"TradeStock",query:b({market:e,code:o},r)});case 3:case"end":return n.stop()}}),n)}))),function(n){return k.apply(this,arguments)}),q=function(n){n.symbol;var t=n.stockCode,e=n.stockMarket,o=(n.stockName,n.instance,h(n,f)),i=r(o),a={url:"/pages/quote/quote?market=".concat(e,"&scode=").concat(t).concat(i?"&".concat(i):"")};wx&&wx.navigateTo?wx.navigateTo(a):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(a)},A=function(n){var t=n.symbol,e=n.stockType,o=n.stockName,i=(n.instance,h(n,g)),a=r(i),c="symbol=".concat(t,"&stockType=").concat(e,"&stockName=").concat(o).concat(a?"&".concat(a):""),u="https://wzq.tenpay.com/mp/v2/index.html#/kch/etf-teaching?".concat(c),s={url:"/pages/additional/webview/index?url=".concat(encodeURIComponent(u))};wx&&wx.navigateTo?wx.navigateTo(s):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(s)},I=function(n){var t=S(n);return t&&t.hasBind.value},E=function(n){return wx&&wx.getStorageSync?wx.getStorageSync(n):localStorage?localStorage.getItem(n):void 0},L=function(n,t){wx&&wx.setStorageSync?wx.setStorageSync(n,t):localStorage&&localStorage.setItem(n,t)},z=function(n){"show"===n?wx&&wx.showNavigationBarLoading&&wx.showNavigationBarLoading():"hide"===n&&wx&&wx.hideNavigationBarLoading&&wx.hideNavigationBarLoading()},M=function n(t){var e=t.title,o=t.success,i=t.fail,a=t.complete;wx&&n&&wx.setNavigationBarTitle({title:e,success:o,fail:i,complete:a})},R=function(n){var t=n.instance,e=n.title,o=h(n,v);wx&&wx.showToast?wx.showToast(b({title:e},o)):t&&t.$cApi&&t.$cApi.showToast&&t.$cApi.showToast(e)},_=function(n){return!!n&&["sz","sh","hk","us","pt","bj","nq","fu","ft"].includes(n.substr(0,2))},H=function(n){n.instance;var t=n.id,e=(n.title,h(n,m)),o=r(e),i={url:"/pages/report/AIFinancial/index?id=".concat(t).concat(o?"&".concat(o):"")};wx&&wx.navigateTo?wx.navigateTo(i):window&&window.wx&&window.wx.miniProgram&&window.wx.miniProgram.navigateTo(i)},F=o||{};t.a=F},8745:function(e,o,i){i.d(o,"a",(function(){return l}));var a=i("2693"),r=function(n,t,e,o){a.a.navigateToNewsDetail(c({instance:n,id:t,title:e},o))},u=function(n,t,e){a.a.navigateToVideoDetail(c({instance:n,id:t},e))},s=new Map([[{type:0,specalType:0},function(n,t,e){r(n,t.id,t.title,e)}],[{type:1,specalType:0},function(n,t,e){r(n,t.id,t.title,e)}],[{type:2,specalType:0},function(n,t,e){r(n,t.id,t.title,e)}],[{type:3,specalType:0},function(n,t,e){r(n,t.id,t.title,e)}],[{type:1,specalType:2},function(n,t,e){!function(n,t,e){a.a.navigateToMorningReport(c({instance:n,id:t},e))}(n,t.id,e)}],[{type:4,specalType:0},function(n,t,e){!function(n,t,e,o){a.a.navigateToNewsSubject(c({instance:n,id:t,title:e},o))}(n,t.id,t.title,e)}],[{type:4,specalType:1},function(n,t){!function(n,t){a.a.navigateToLiveCalendar({instance:n,date:t})}(n,t.date)}],[{type:7,specalType:0},function(n,t,e){u(n,t.id,e)}],[{type:8,specalType:0},function(n,t,e){u(n,t.id,e)}],[{type:9,specalType:0},function(n,t,e){}],[{type:9,specalType:0},function(n,t,e){}],[{type:13,specalType:0},function(n,t,e){}],[{type:14,specalType:0},function(n,t,e){!function(n,t,e){a.a.navigateToLiveDetail(c({instance:n,id:t},e))}(n,t.id,e)}],[{type:19,specalType:0},function(n,t,e){}],[{type:21,specalType:0},function(n,t,e){}],[{type:26,specalType:0},function(n,t,e){}],[{type:27,specalType:0},function(n,t,e){!function(n,t,e,o){a.a.navigateToAIFinancialReport(c({instance:n,id:t,title:e},o))}(n,t.id,t.title,e)}]]);function l(e,o,i,a){var r=this;t(s).filter((function(t){var i=n(t,1)[0];return i.type===e&&i.specalType===o})).forEach((function(t){var e=n(t,2);return e[0],e[1].call(r,i.instance,i.params,a)}))}},ab95:function(n,t,e){},ceee8:function(n,t,e){e.r(t);var o=e("8745"),i=e("9051"),a={props:{title:{type:String,default:""},data:{type:Array,default:function(){return[]}}},data:function(){return{}},methods:{goNewsDetail:function(n){i.e.report("history.news_list_detail.click");var t=n.special_type,e=n.news_type;Object(o.a)(e,t,{instance:this,params:n})}}},r=(e("e583"),e("2877")),c=Object(r.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"0fea99ba",null);t.default=c.exports},e583:function(n,t,e){var o=e("ab95");e.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/newsHistoryBlock-create-component",{"/pages/profileCom/wzq-profile-page/components/newsHistoryBlock-create-component":function(n,t,e){e("543d").createComponent(e("ceee8"))}},[["/pages/profileCom/wzq-profile-page/components/newsHistoryBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/newsHistoryBlock.js'});require("pages/profileCom/wzq-profile-page/components/newsHistoryBlock.js");$gwx9_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_18 || [];
function gz$gwx9_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stock-history-wrapper _div data-v-f62fd32c'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'newsData']])
Z([3,'timeString'])
Z([3,'__l'])
Z([3,'history-wrapper data-v-f62fd32c'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([[6],[[7],[3,'item']],[3,'timeString']])
Z([[2,'+'],[1,'39b976f8-1-'],[[7],[3,'__i0__']]])
Z([[7],[3,'showEmpty']])
Z(z[5])
Z([3,'data-v-f62fd32c'])
Z([3,'39b976f8-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_18=true;
var x=['./pages/profileCom/wzq-profile-page/components/newsHistoryList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_18_1()
var cBE=_n('view')
_rz(z,cBE,'class',0,e,s,gg)
var oDE=_v()
_(cBE,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_mz(z,'news-history-block',['bind:__l',5,'class',1,'data',2,'title',3,'vueId',4],[],lGE,oFE,gg)
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=4
_2z(z,3,cEE,e,s,gg,oDE,'item','__i0__','timeString')
var hCE=_v()
_(cBE,hCE)
if(_oz(z,10,e,s,gg)){hCE.wxVkey=1
var bKE=_mz(z,'empty-show',['bind:__l',11,'class',1,'vueId',2],[],e,s,gg)
_(hCE,bKE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryList.wxml'] = [$gwx9_XC_18, './pages/profileCom/wzq-profile-page/components/newsHistoryList.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/newsHistoryList.wxml'] = $gwx9_XC_18( './pages/profileCom/wzq-profile-page/components/newsHistoryList.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/newsHistoryList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/newsHistoryList.js";define("pages/profileCom/wzq-profile-page/components/newsHistoryList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/newsHistoryList"],{"0311":function(e,t,n){var r=n("a0e8");n.n(r).a},42982:function(e,t,n){n.r(t);var r=n("a34a"),o=n.n(r),a=n("9051"),c=n("2a0d"),i=n("ed09"),s=n("e9d8");function u(e){return function(e){if(Array.isArray(e))return p(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return p(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return p(e,t)}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function l(e,t,n,r,o,a,c){try{var i=e[a](c),s=i.value}catch(e){return void n(e)}i.done?t(s):Promise.resolve(s).then(r,o)}function f(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function c(e){l(a,r,o,c,i,"next",e)}function i(e){l(a,r,o,c,i,"throw",e)}c(void 0)}))}}var m={components:{NewsHistoryBlock:function(){n.e("/pages/profileCom/wzq-profile-page/components/newsHistoryBlock").then(function(){return resolve(n("ceee8"))}.bind(null,n)).catch(n.oe)},EmptyShow:function(){n.e("/pages/profileCom/wzq-profile-page/components/emptyShow").then(function(){return resolve(n("1ad1"))}.bind(null,n)).catch(n.oe)}},props:{},setup:function(e,t){var n=t.emit,r=0,p=!0,l=!1,m=Object(i.ref)([]),b=Object(i.computed)((function(){return 0===m.value.length}));function w(e){return y.apply(this,arguments)}function y(){return(y=f(o.a.mark((function e(t){var i,f,b,w,y,h;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t&&(r=0,p=!0),!l){e.next=4;break}return e.abrupt("return",!1);case 4:return l=!0,e.next=7,c.b.queryMyHistory(c.a.news,r,20);case 7:if(0!==(i=e.sent).retcode){e.next=22;break}if(b=i.has_more,w=i.offset_time,y=i.news_records,b||n("loadAll","news",0===y.length),0!==y.length){e.next=14;break}return l=!1,e.abrupt("return",!0);case 14:return h=Object(s.b)(y),r&&Object(s.c)(m.value,h),t&&(m.value=[]),(f=m.value).splice.apply(f,[m.value.length,0].concat(u(h))),p=b,r=w,l=!1,e.abrupt("return",!p);case 22:l=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3}),e.next=31;break;case 26:e.prev=26,e.t0=e.catch(0),l=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3});case 31:case"end":return e.stop()}}),e,null,[[0,26]])})))).apply(this,arguments)}return f(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:w(),a.e.report("history.news_list.brow");case 2:case"end":return e.stop()}}),e)})))(),{newsData:m,loadMore:w,showEmpty:b}}},b=(n("0311"),n("2877")),w=Object(b.a)(m,(function(){this.$createElement;this._self._c}),[],!1,null,"f62fd32c",null);t.default=w.exports},a0e8:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/newsHistoryList-create-component",{"/pages/profileCom/wzq-profile-page/components/newsHistoryList-create-component":function(e,t,n){n("543d").createComponent(n("42982"))}},[["/pages/profileCom/wzq-profile-page/components/newsHistoryList-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/newsHistoryList.js'});require("pages/profileCom/wzq-profile-page/components/newsHistoryList.js");$gwx9_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_19 || [];
function gz$gwx9_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[0])
Z([3,'__e'])
Z([3,'list-item _div data-v-46a40bba'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goStockDetail']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'data']],[1,'']],[[7],[3,'index']]]]]]],[1,'data.title']]]]]]]]]]])
Z([3,'stock-detail-symbol _div data-v-46a40bba'])
Z([3,'__l'])
Z([[4],[[5],[[5],[[5],[1,'data-v-46a40bba']],[1,'m-icon']],[[2,'?:'],[[7],[3,'isMp']],[1,'mp'],[1,'']]]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'market']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'scode']])
Z([[2,'+'],[1,'6a64bea8-1-'],[[7],[3,'index']]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'delayed']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_19=true;
var x=['./pages/profileCom/wzq-profile-page/components/stockHistoryBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_19_1()
var xME=_v()
_(r,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],cPE,fOE,gg)
var oTE=_n('view')
_rz(z,oTE,'class',7,cPE,fOE,gg)
var aVE=_mz(z,'market-icon',['bind:__l',8,'class',1,'market',2,'scode',3,'vueId',4],[],cPE,fOE,gg)
_(oTE,aVE)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,13,cPE,fOE,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
_(cSE,oTE)
_(hQE,cSE)
return hQE
}
xME.wxXCkey=4
_2z(z,2,oNE,e,s,gg,xME,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryBlock.wxml'] = [$gwx9_XC_19, './pages/profileCom/wzq-profile-page/components/stockHistoryBlock.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryBlock.wxml'] = $gwx9_XC_19( './pages/profileCom/wzq-profile-page/components/stockHistoryBlock.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/stockHistoryBlock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/stockHistoryBlock.js";define("pages/profileCom/wzq-profile-page/components/stockHistoryBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/stockHistoryBlock"],{"1ecb":function(e,o,t){},"42c8":function(e,o,t){t.r(o);var n=t("5f03"),r=t("9051"),a={components:{MarketIcon:function(){Promise.all([t.e("common/vendor"),t.e("/pages/profileCom/wzq-profile-page/components/MarketIcon")]).then(function(){return resolve(t("66eb"))}.bind(null,t)).catch(t.oe)}},props:{title:{type:String,default:""},data:{type:Array,default:function(){return[]}}},data:function(){return{}},computed:{isMp:function(){return!0}},methods:{zdfFormat:function(e){var o=parseFloat(e);return o||0===o?"".concat(o>0?"+":"").concat(o.toFixed(2),"%"):"--"},getZdpClass:function(e){return+e>0?"rise":+e<0?"drop":"equal"},goStockDetail:function(e){var o=e.scode,t=e.market,a=e.type,c=e.originalScode;r.e.report("history.stock_list_quote.click"),this.$emit("clickItem",e),n.a.routeTo({name:"stockdetail",query:{scode:c||o,market:t,stockType:a}})},toggleAdded:function(e,o,t){r.e.report("history.stock_list_add.click"),this.$emit("toggleAdd",e,o,t)}}},c=(t("5e07"),t("2877")),i=Object(c.a)(a,(function(){var e=this,o=(e.$createElement,e._self._c,e.__map(e.data,(function(o,t){return{$orig:e.__get_orig(o),m0:e.getZdpClass(o.zdf),m1:e.zdfFormat(o.zdf)}})));e._isMounted||(e.e0=function(o,t){var n;return t=((n=arguments[arguments.length-1].currentTarget.dataset).eventParams||n["event-params"]).item,o.stopPropagation(),e.toggleAdded(t,t.added?"del":"add",e.title)}),e.$mp.data=Object.assign({},{$root:{l0:o}})}),[],!1,null,"46a40bba",null);o.default=i.exports},"5e07":function(e,o,t){var n=t("1ecb");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/stockHistoryBlock-create-component",{"/pages/profileCom/wzq-profile-page/components/stockHistoryBlock-create-component":function(e,o,t){t("543d").createComponent(t("42c8"))}},[["/pages/profileCom/wzq-profile-page/components/stockHistoryBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/stockHistoryBlock.js'});require("pages/profileCom/wzq-profile-page/components/stockHistoryBlock.js");$gwx9_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_20 || [];
function gz$gwx9_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stock-history-wrapper _div data-v-04ff0e80'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'stockData']])
Z([3,'timeString'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[6])
Z([3,'history-wrapper listRef data-v-04ff0e80 vue-ref-in-for'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^toggleAdd']],[[4],[[5],[[4],[[5],[1,'toggleAdd']]]]]]]],[[4],[[5],[[5],[1,'^clickItem']],[[4],[[5],[[4],[[5],[1,'handleClickItem']]]]]]]]])
Z([3,'listRef'])
Z([[6],[[7],[3,'item']],[3,'timeString']])
Z(z[12])
Z([[2,'+'],[1,'7b964109-1-'],[[7],[3,'__i0__']]])
Z([[7],[3,'showEmpty']])
Z(z[5])
Z([3,'data-v-04ff0e80'])
Z([3,'7b964109-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_20=true;
var x=['./pages/profileCom/wzq-profile-page/components/stockHistoryList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_20_1()
var eXE=_n('view')
_rz(z,eXE,'class',0,e,s,gg)
var oZE=_v()
_(eXE,oZE)
var x1E=function(f3E,o2E,c4E,gg){
var o6E=_mz(z,'stock-history-block',['bind:__l',5,'bind:clickItem',1,'bind:toggleAdd',2,'class',3,'data',4,'data-event-opts',5,'data-ref',6,'id',7,'title',8,'vueId',9],[],f3E,o2E,gg)
_(c4E,o6E)
return c4E
}
oZE.wxXCkey=4
_2z(z,3,x1E,e,s,gg,oZE,'item','__i0__','timeString')
var bYE=_v()
_(eXE,bYE)
if(_oz(z,15,e,s,gg)){bYE.wxVkey=1
var c7E=_mz(z,'empty-show',['bind:__l',16,'class',1,'vueId',2],[],e,s,gg)
_(bYE,c7E)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryList.wxml'] = [$gwx9_XC_20, './pages/profileCom/wzq-profile-page/components/stockHistoryList.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/stockHistoryList.wxml'] = $gwx9_XC_20( './pages/profileCom/wzq-profile-page/components/stockHistoryList.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/stockHistoryList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/stockHistoryList.js";define("pages/profileCom/wzq-profile-page/components/stockHistoryList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/stockHistoryList"],{"8c5ff":function(e,t,n){},9729:function(e,t,n){var r=n("8c5ff");n.n(r).a},bfdd:function(e,t,n){n.r(t);var r=n("a34a"),o=n.n(r),a=n("9051"),i=n("2a0d"),c=n("ed09"),u=n("e9d8"),l=n("57fb");function s(e){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function f(e){return function(e){if(Array.isArray(e))return p(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return p(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return p(e,t)}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function d(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function m(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?d(Object(n),!0).forEach((function(t){b(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):d(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function b(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==s(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!==s(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===s(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function y(e,t,n,r,o,a,i){try{var c=e[a](i),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function v(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(e){y(a,r,o,i,c,"next",e)}function c(e){y(a,r,o,i,c,"throw",e)}i(void 0)}))}}var h,g=null,k={components:{StockHistoryBlock:function(){Promise.all([n.e("common/vendor"),n.e("/pages/profileCom/wzq-profile-page/components/stockHistoryBlock")]).then(function(){return resolve(n("42c8"))}.bind(null,n)).catch(n.oe)},EmptyShow:function(){n.e("/pages/profileCom/wzq-profile-page/components/emptyShow").then(function(){return resolve(n("1ad1"))}.bind(null,n)).catch(n.oe)}},setup:function(e,t){var n=t.emit,r=0,s=!0,p=!1,d=Object(c.ref)(null),b=Object(c.ref)([]),y=Object(c.computed)((function(){return 0===b.value.length})),k=Object(c.ref)([]),w=Object(c.getCurrentInstance)().proxy||Object(c.getCurrentInstance)();function O(e,t,n){b.value.filter((function(t){return t.data.find((function(t){return t.symbol===e.symbol}))})).forEach((function(r){null!=r&&r.data&&r.data.filter((function(t){return t.symbol===e.symbol})).forEach((function(e){e[t]=n}))}))}function S(e){return j.apply(this,arguments)}function j(){return(j=v(o.a.mark((function e(t){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x();case 2:O(t,"added",k.value.includes(t.symbol)),d.value=null;case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function x(){return A.apply(this,arguments)}function A(){return(A=v(o.a.mark((function e(){var t,n,r,a,c;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.b.queryStockAdd();case 2:0===(null==(t=e.sent)?void 0:t.code)&&(a=null==t||null===(n=t.data)||void 0===n||null===(r=n.grouplist)||void 0===r?void 0:r.find((function(e){var t;return"1"===(null===(t=e.groupinfo)||void 0===t?void 0:t.type)})))&&(k.value=(null==a||null===(c=a.stocklist)||void 0===c?void 0:c.map((function(e){return e.symbol})))||[]);case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function P(){return(P=v(o.a.mark((function e(t,n){var r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,r=t.symbol,e.next=4,i.b.toggleChooseAdd(r,n);case 4:0===e.sent.code?(a.e.toast("add"===n?"已添加自选":"已删除自选"),O(t,"added","add"===n)):a.e.toast("系统繁忙","error"),e.next=12;break;case 8:e.prev=8,e.t0=e.catch(0),a.e.toast("系统繁忙","error");case 12:case"end":return e.stop()}}),e,null,[[0,8]])})))).apply(this,arguments)}function E(e){if(Array.isArray(e))return e.map((function(e){var t=l.g.splitSymbol(e.symbol),n=t.market,r=t.scode;return m(m({},e),{},{market:n,scode:l.g.trimScode(r),originalScode:r,added:k.value.includes(e.symbol)})}))}function T(e){return C.apply(this,arguments)}function C(){return(C=v(o.a.mark((function e(t){var c,l,d,m,y,v,g;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t){r=0,s=!0;try{clearTimeout(h),q()}catch(e){}}if(!p){e.next=4;break}return e.abrupt("return",!1);case 4:if(p=!0,0!==k.value.length&&!t){e.next=8;break}return e.next=8,x();case 8:return e.next=10,i.b.queryMyHistory(i.a.stock,r,20);case 10:if(0!==(c=e.sent).retcode){e.next=26;break}if(d=c.has_more,m=c.offset_time,y=c.stock_records,d||n("loadAll","stock"),0!==y.length){e.next=17;break}return p=!1,e.abrupt("return",!0);case 17:return v=E(y),g=Object(u.b)(v),0!==r&&Object(u.c)(b.value,g),t&&(b.value=[]),(l=b.value).splice.apply(l,[b.value.length,0].concat(f(g))),s=d,r=m,p=!1,e.abrupt("return",!s);case 26:p=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3}),e.next=35;break;case 30:e.prev=30,e.t0=e.catch(0),p=!1,a.e.toast("系统繁忙，请稍后重试","none",{duration:3e3});case 35:case"end":return e.stop()}}),e,null,[[0,30]])})))).apply(this,arguments)}function q(){return H.apply(this,arguments)}function H(){return(H=v(o.a.mark((function e(){var t,n,r,a,i,c,l,s,f,p;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g.getMarketState({market:0},{needProcess:!0});case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0="";case 5:if(i=e.t0,c=((null==i||null===(t=i.split)||void 0===t?void 0:t.call(i,"|"))||[]).map((function(e){return e.split("_")})),l=c.filter((function(e){return"NEWSH"===e[0]})),s=c.filter((function(e){return"NEWHK"===e[0]})),f=c.filter((function(e){return"NEWUS"===e[0]})),(p="open"===(null==l||null===(n=l[0])||void 0===n?void 0:n[1])||"open"===(null==s||null===(r=s[0])||void 0===r?void 0:r[1])||"open"===(null==f||null===(a=f[0])||void 0===a?void 0:a[1]))&&Object(u.a)(w,"listRef",I),p){e.next=14;break}return e.abrupt("return");case 14:h=setTimeout((function(){q(),clearTimeout(h)}),5e3);case 15:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function I(e){var t;b.value.filter((function(t){return e.includes(t.timeString)})).forEach((t=v(o.a.mark((function e(t){var n,r,a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,r=n.filter((function(e){return!(l.g.isHKMarket(e.market)&&!l.g.isIndex(e.type))})).map((function(e){return e.symbol})),e.next=4,g.getQTs(r);case 4:a=e.sent,n.forEach((function(e){var t,n;null!==(t=a[e.symbol])&&void 0!==t&&t[5]&&O(e,"zdf",a[e.symbol][5]),null!==(n=a[e.symbol])&&void 0!==n&&n[3]&&O(e,"price",a[e.symbol][3])}));case 6:case"end":return e.stop()}}),e)}))),function(e){return t.apply(this,arguments)}))}return g||(g=new l.c((function(e){return a.e.request(e,"GET")}))),v(o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:T(),x(),a.e.report("history.stock_list.brow");case 3:case"end":return e.stop()}}),e)})))(),Object(c.onMounted)((function(){q()})),Object(c.onActivated)((function(){x(),d.value&&S(d.value),q()})),Object(c.onDeactivated)((function(){clearTimeout(h)})),Object(c.onBeforeUnmount)((function(){clearTimeout(h)})),{stockData:b,toggleAdd:function(e,t){return P.apply(this,arguments)},loadMore:T,showEmpty:y,refreshStockAddedStatus:S,getStockAddList:x,handleClickItem:function(e){d.value=e},lastItem:d,getTradeTime:q}},onPageShow:function(){this.getStockAddList(),this.lastItem&&this.refreshStockAddedStatus(this.lastItem),this.getTradeTime()},onPageHide:function(){clearTimeout(h)}},w=(n("9729"),n("2877")),O=Object(w.a)(k,(function(){this.$createElement;this._self._c}),[],!1,null,"04ff0e80",null);t.default=O.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/stockHistoryList-create-component",{"/pages/profileCom/wzq-profile-page/components/stockHistoryList-create-component":function(e,t,n){n("543d").createComponent(n("bfdd"))}},[["/pages/profileCom/wzq-profile-page/components/stockHistoryList-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/stockHistoryList.js'});require("pages/profileCom/wzq-profile-page/components/stockHistoryList.js");$gwx9_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_21 || [];
function gz$gwx9_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'userInfo']],[[2,'=='],[[6],[[7],[3,'userInfo']],[3,'subscribe']],[1,'0']]],[[7],[3,'zhidingImageUrlPlatform']]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_21=true;
var x=['./pages/profileCom/wzq-profile-page/components/topGuide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_21_1()
var l9E=_v()
_(r,l9E)
if(_oz(z,0,e,s,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/components/topGuide.wxml'] = [$gwx9_XC_21, './pages/profileCom/wzq-profile-page/components/topGuide.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/components/topGuide.wxml'] = $gwx9_XC_21( './pages/profileCom/wzq-profile-page/components/topGuide.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/components/topGuide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/components/topGuide.js";define("pages/profileCom/wzq-profile-page/components/topGuide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/components/topGuide"],{a634:function(e,o,t){var n=t("d6e1");t.n(n).a},d6e1:function(e,o,t){},f74c:function(e,o,t){t.r(o),t("9051");var n={inject:{stockBridge:{default:{}}},props:{userInfo:{type:Object,default:function(){return{}}},isSimpleMode:{type:Boolean,default:!0}},data:function(){return{}},computed:{zhidingImageUrlPlatform:function(){var e,o,t;return"stock"===(null===(e=this.stockBridge)||void 0===e?void 0:e.SHELL)?"https://st.gtimg.com/design/01a8316deb164158468f7da9cb306d85.png":"mpwzq"===(null===(o=this.stockBridge)||void 0===o?void 0:o.SHELL)||"wzqlight"===(null===(t=this.stockBridge)||void 0===t?void 0:t.SHELL)?"https://st.gtimg.com/design/19c91f3e6b57702fc93f653e763947a9.png":""}}},p=(t("a634"),t("2877")),i=Object(p.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"5d922adb",null);o.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/components/topGuide-create-component",{"/pages/profileCom/wzq-profile-page/components/topGuide-create-component":function(e,o,t){t("543d").createComponent(t("f74c"))}},[["/pages/profileCom/wzq-profile-page/components/topGuide-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/components/topGuide.js'});require("pages/profileCom/wzq-profile-page/components/topGuide.js");$gwx9_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_22 || [];
function gz$gwx9_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'history-page-wrapper _div data-v-28bc5bc6'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-28bc5bc6'])
Z([[7],[3,'curTabIndex']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^clickTab']],[[4],[[5],[[4],[[5],[1,'clickTab']]]]]]]]])
Z([3,'3d05fe80-1'])
Z(z[2])
Z([3,'swiper-container data-v-28bc5bc6'])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeSwiperIndex']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,350])
Z(z[2])
Z(z[2])
Z([3,'my-history data-v-28bc5bc6'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'pullRefresh']],[[4],[[5],[1,'stock']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'loadMore']],[[4],[[5],[1,'stock']]]]]]]]]]])
Z([1,true])
Z([3,'100'])
Z([[6],[[7],[3,'refreshTriggered']],[3,'stock']])
Z(z[16])
Z(z[1])
Z(z[2])
Z([3,'stock data-v-28bc5bc6 vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^loadAll']],[[4],[[5],[[4],[[5],[1,'loadAll']]]]]]]]])
Z([3,'stock'])
Z([3,'3d05fe80-2'])
Z(z[2])
Z(z[2])
Z(z[14])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'pullRefresh']],[[4],[[5],[1,'basket']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'loadMore']],[[4],[[5],[1,'basket']]]]]]]]]]])
Z(z[16])
Z(z[17])
Z([[6],[[7],[3,'refreshTriggered']],[3,'basket']])
Z(z[16])
Z(z[1])
Z(z[2])
Z([3,'basket data-v-28bc5bc6 vue-ref'])
Z(z[23])
Z([3,'basket'])
Z([3,'3d05fe80-3'])
Z(z[2])
Z(z[2])
Z(z[14])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'pullRefresh']],[[4],[[5],[1,'news']]]]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[[5],[1,'loadMore']],[[4],[[5],[1,'news']]]]]]]]]]])
Z(z[16])
Z(z[17])
Z([[6],[[7],[3,'refreshTriggered']],[3,'news']])
Z(z[16])
Z(z[1])
Z(z[2])
Z([3,'news data-v-28bc5bc6 vue-ref'])
Z(z[23])
Z([3,'news'])
Z([3,'3d05fe80-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_22=true;
var x=['./pages/profileCom/wzq-profile-page/history/mp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_22_1()
var tAF=_n('view')
_rz(z,tAF,'class',0,e,s,gg)
var eBF=_mz(z,'history-tab',['bind:__l',1,'bind:clickTab',1,'class',2,'curIndex',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(tAF,eBF)
var bCF=_mz(z,'swiper',['bindchange',7,'class',1,'current',2,'data-event-opts',3,'duration',4],[],e,s,gg)
var oDF=_mz(z,'scroll-view',['bindrefresherrefresh',12,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var xEF=_mz(z,'stock-history-list',['bind:__l',20,'bind:loadAll',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(oDF,xEF)
_(bCF,oDF)
var oFF=_mz(z,'scroll-view',['bindrefresherrefresh',26,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var fGF=_mz(z,'basket-history-list',['bind:__l',34,'bind:loadAll',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(oFF,fGF)
_(bCF,oFF)
var cHF=_mz(z,'scroll-view',['bindrefresherrefresh',40,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var hIF=_mz(z,'news-history-list',['bind:__l',48,'bind:loadAll',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(cHF,hIF)
_(bCF,cHF)
_(tAF,bCF)
_(r,tAF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileCom/wzq-profile-page/history/mp.wxml'] = [$gwx9_XC_22, './pages/profileCom/wzq-profile-page/history/mp.wxml'];else __wxAppCode__['pages/profileCom/wzq-profile-page/history/mp.wxml'] = $gwx9_XC_22( './pages/profileCom/wzq-profile-page/history/mp.wxml' );
	;__wxRoute = "pages/profileCom/wzq-profile-page/history/mp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileCom/wzq-profile-page/history/mp.js";define("pages/profileCom/wzq-profile-page/history/mp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/profileCom/wzq-profile-page/history/mp"],{"14ae":function(e,o,n){},c041:function(e,o,n){var r=n("14ae");n.n(r).a},d2ad:function(e,o,n){n.r(o);var r={components:{HistoryTab:function(){n.e("/pages/profileCom/wzq-profile-page/components/historyTab").then(function(){return resolve(n("e3bb"))}.bind(null,n)).catch(n.oe)},StockHistoryList:function(){Promise.all([n.e("/pages/profileCom/wzq-profile-page/common/vendor"),n.e("common/vendor"),n.e("/pages/profileCom/wzq-profile-page/components/stockHistoryList")]).then(function(){return resolve(n("bfdd"))}.bind(null,n)).catch(n.oe)},BasketHistoryList:function(){Promise.all([n.e("/pages/profileCom/wzq-profile-page/common/vendor"),n.e("common/vendor"),n.e("/pages/profileCom/wzq-profile-page/components/basketHistoryList")]).then(function(){return resolve(n("20ac"))}.bind(null,n)).catch(n.oe)},NewsHistoryList:function(){Promise.all([n.e("/pages/profileCom/wzq-profile-page/common/vendor"),n.e("common/vendor"),n.e("/pages/profileCom/wzq-profile-page/components/newsHistoryList")]).then(function(){return resolve(n("42982"))}.bind(null,n)).catch(n.oe)}},data:function(){return{curTabIndex:0,refreshTriggered:{stock:!1,basket:!1,news:!1},enableLoadMore:{stock:!0,basket:!0,news:!0},swiperHeight:0}},methods:{clickTab:function(e){this.curTabIndex=e},changeSwiperIndex:function(e){var o;this.curTabIndex=null==e||null===(o=e.detail)||void 0===o?void 0:o.current},pullRefresh:function(e){var o=this;this.refreshTriggered[e]=!0,this.enableLoadMore[e]=!0,this.$refs[e].loadMore(!0),setTimeout((function(){o.refreshTriggered[e]=!1}),300)},loadMore:function(e){this.enableLoadMore[e]&&this.$refs[e].loadMore()},loadAll:function(e,o){this.enableLoadMore[e]=!1}}},t=(n("c041"),n("2877")),i=Object(t.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,"28bc5bc6",null);o.default=i.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/profileCom/wzq-profile-page/history/mp-create-component",{"/pages/profileCom/wzq-profile-page/history/mp-create-component":function(e,o,n){n("543d").createComponent(n("d2ad"))}},[["/pages/profileCom/wzq-profile-page/history/mp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/profileCom/wzq-profile-page/history/mp.js'});require("pages/profileCom/wzq-profile-page/history/mp.js");