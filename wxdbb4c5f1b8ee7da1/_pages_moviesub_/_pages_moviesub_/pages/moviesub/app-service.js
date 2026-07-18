var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/moviesub/comment.json'] = {"enablePullDownRefresh":true,"usingComponents":{"comment-star":"../movie/components/commentStar/_index","bottomModal":"../movie/components/commentBottomModal/_index","comment-input":"../movie/components/commentInput/_index","dialog":"../../components/dialog/_index","comment":"../movie/components/comment/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/moviesub/components/star/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/moviesub/photo.json'] = {"enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/moviesub/preview.json'] = {"navigationBarTitleText":"预告片","usingComponents":{"star":"./components/star/_index","movie-card":"../movie/components/movieCard/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider","task-countdown":"../../components/task-count-down/index"}};
		__wxAppCode__['pages/moviesub/rolePhoto.json'] = {"navigationBarTitleText":"影人剧照","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"exception":"../../components/exception/index","customnavigation":"../../components/navigation/index"}};
		__wxAppCode__['pages/moviesub/share.json'] = {"navigationBarTitleText":"分享影片","usingComponents":{"dialog":"../../components/dialog/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/moviesub/shows.json'] = {"enablePullDownRefresh":true,"navigationBarTextStyle":"black","navigationBarBackgroundColor":"#fff","usingComponents":{"tab":"../../components/tab/index","exception":"../../components/exception/index"}};
		__wxAppCode__['pages/moviesub/watched.json'] = {"navigationBarTitleText":"看过","enablePullDownRefresh":true,"usingComponents":{"tab":"../../components/tab/index","exception":"../../components/exception/index"}};
		__wxAppCode__['pages/moviesub/wish.json'] = {"navigationBarTitleText":"想看","enablePullDownRefresh":true,"usingComponents":{"tab":"../../components/tab/index","exception":"../../components/exception/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/moviesub/_movie.wxml"]=["./pages/moviesub/_list-delete.wxml","./tpl/movie-tag.wxml",];__WXML_DEP__["./pages/moviesub/_wish-content.wxml"]=["./pages/moviesub/_list-delete.wxml","./pages/moviesub/_movie.wxml","./pages/moviesub/_tags.wxml",];__WXML_DEP__["./pages/moviesub/comment.wxml"]=["./footer.wxml","./pages/movie/_tag.wxml",];__WXML_DEP__["./pages/moviesub/photo.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/moviesub/preview.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/moviesub/rolePhoto.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/moviesub/share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/moviesub/shows.wxml"]=["./footer.wxml","./pages/moviesub/_wish-content.wxml",];__WXML_DEP__["./pages/moviesub/watched.wxml"]=["./footer.wxml","./pages/moviesub/_wish-content.wxml",];__WXML_DEP__["./pages/moviesub/wish.wxml"]=["./footer.wxml","./pages/moviesub/_wish-content.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
function gz$gwx23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_1)return __WXML_GLOBAL__.ops_cached.$gwx23_1
__WXML_GLOBAL__.ops_cached.$gwx23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-delete-button'])
Z([3,'list-delete-radio'])
Z([[7],[3,'deleteOpen']])
Z([3,'list-delete-footer'])
Z(z[2])
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_1);return __WXML_GLOBAL__.ops_cached.$gwx23_1
}
function gz$gwx23_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_2)return __WXML_GLOBAL__.ops_cached.$gwx23_2
__WXML_GLOBAL__.ops_cached.$gwx23_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'ListDelete']],[[6],[[7],[3,'ListDelete']],[3,'deleteOpen']]],[1,'tapDeleteRadio'],[1,'onTapNavi']])
Z([3,'movie clearfix'])
Z([[7],[3,'objId']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/movie/movie?movieId\x3d'],[[7],[3,'objId']]],[1,'\x26preImg\x3d']],[[7],[3,'imgUrl']]],[1,'\x26preName\x3d']],[[7],[3,'name']]])
Z([3,'navigate'])
Z([[9],[[10],[[7],[3,'ListDelete']]],[[8],'deleteKey',[[7],[3,'objId']]]])
Z([3,'list-delete-radio'])
Z([a,[3,'movie-content flex flex-column '],[[2,'?:'],[[2,'&&'],[[7],[3,'ListDelete']],[[6],[[7],[3,'ListDelete']],[3,'deleteOpen']]],[1,'left-more'],[1,'']]])
Z([3,'flex-item flex flex-middle version-font'])
Z([[7],[3,'version']])
Z([3,'index'])
Z(z[10])
Z([[9],[[8],'tag',[[6],[[7],[3,'item']],[3,'tag']]],[[8],'isIMAX',[[6],[[7],[3,'item']],[3,'isIMAX']]]])
Z([3,'movie-tag'])
Z([[7],[3,'preShow']])
Z([3,'flex'])
Z([3,'flex flex-item flex-column movie-desc'])
Z([[2,'!'],[[7],[3,'watched']]])
Z([[2,'>'],[[7],[3,'wishnum']],[1,0]])
Z([[2,'>'],[[7],[3,'score']],[1,0]])
Z([[2,'&&'],[[7],[3,'comment']],[[7],[3,'watched']]])
Z([3,'comment-score flex-middle'])
Z([[2,'&&'],[[6],[[7],[3,'comment']],[3,'id']],[[6],[[7],[3,'comment']],[3,'score']]])
Z(z[23])
Z([[2,'!'],[[2,'&&'],[[7],[3,'ListDelete']],[[6],[[7],[3,'ListDelete']],[3,'deleteOpen']]]])
Z([3,'collectFormId'])
Z([3,'movie-button'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'comment']],[3,'id']]],[[7],[3,'watched']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showSt']],[1,3]],[[2,'!'],[[7],[3,'watched']]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showSt']],[1,4]],[[2,'!'],[[7],[3,'watched']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_2);return __WXML_GLOBAL__.ops_cached.$gwx23_2
}
function gz$gwx23_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_3)return __WXML_GLOBAL__.ops_cached.$gwx23_3
__WXML_GLOBAL__.ops_cached.$gwx23_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tag-list'])
Z([[2,'&&'],[[7],[3,'tagList']],[[6],[[7],[3,'tagList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_3);return __WXML_GLOBAL__.ops_cached.$gwx23_3
}
function gz$gwx23_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_4)return __WXML_GLOBAL__.ops_cached.$gwx23_4
__WXML_GLOBAL__.ops_cached.$gwx23_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wish-content'])
Z([[2,'&&'],[[7],[3,'itemLists']],[[2,'==='],[[6],[[7],[3,'itemLists']],[3,'length']],[1,0]]])
Z([[7],[3,'tagList']])
Z([[9],[[9],[[8],'tagList',[[7],[3,'tagList']]],[[8],'activeIndex',[[7],[3,'activeIndex']]]],[[8],'itemLists',[[7],[3,'itemLists']]]])
Z([3,'tag-list'])
Z([a,[3,'page-container '],[[2,'?:'],[[2,'&&'],[[7],[3,'ListDelete']],[[6],[[7],[3,'ListDelete']],[3,'deleteOpen']]],[1,'show-delete-btn'],[1,'']]])
Z([3,'head-tag'])
Z([[10],[[7],[3,'ListDelete']]])
Z([3,'list-delete-button'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'ListDelete']],[[6],[[7],[3,'ListDelete']],[3,'deleteOpen']]]])
Z([[9],[[8],'tagList',[[7],[3,'tagList']]],[[8],'activeIndex',[[7],[3,'activeIndex']]]])
Z(z[4])
Z([[7],[3,'itemLists']])
Z([3,'index'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'watched',[[7],[3,'watched']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]])
Z([3,'movie'])
Z([[9],[[10],[[7],[3,'ListDelete']]],[[8],'showToast',[[7],[3,'showToast']]]])
Z([3,'list-delete-footer'])
Z([[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'itemLists']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_4);return __WXML_GLOBAL__.ops_cached.$gwx23_4
}
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/moviesub/_list-delete.wxml','./pages/moviesub/_movie.wxml','./_list-delete.wxml','/tpl/movie-tag.wxml','./pages/moviesub/_tags.wxml','./pages/moviesub/_wish-content.wxml','./_movie.wxml','./_tags.wxml'];d_[x[0]]={}
d_[x[0]]["list-delete-button"]=function(e,s,r,gg){
var z=gz$gwx23_1()
var b=x[0]+':list-delete-button'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_list-delete.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["list-delete-radio"]=function(e,s,r,gg){
var z=gz$gwx23_1()
var b=x[0]+':list-delete-radio'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_list-delete.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["list-delete-footer"]=function(e,s,r,gg){
var z=gz$gwx23_1()
var b=x[0]+':list-delete-footer'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_list-delete.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,4,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["movie"]=function(e,s,r,gg){
var z=gz$gwx23_2()
var b=x[1]+':movie'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_movie.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-key',2,'data-url',3,'openType',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,7,e,s,gg)
var fE=_gd(x[1],oD,e_,d_)
if(fE){
var cF=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[1],1,456)
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',9,e,s,gg)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,12,tM,aL,gg)){oP.wxVkey=1
var xQ=_v()
_(oP,xQ)
var oR=_oz(z,14,tM,aL,gg)
var fS=_gd(x[1],oR,e_,d_)
if(fS){
var cT=_1z(z,13,tM,aL,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[1],1,1567)
}
oP.wxXCkey=1
return eN
}
oJ.wxXCkey=2
_2z(z,10,lK,e,s,gg,oJ,'item','index','index')
var cI=_v()
_(oH,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(hG,oH)
var hU=_n('view')
_rz(z,hU,'class',16,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',17,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,18,e,s,gg)){oX.wxVkey=1
var aZ=_v()
_(oX,aZ)
if(_oz(z,19,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,20,e,s,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,21,e,s,gg)){lY.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',22,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,23,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,24,e,s,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,e2)
}
oX.wxXCkey=1
lY.wxXCkey=1
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,25,e,s,gg)){oV.wxVkey=1
var x5=_mz(z,'form',['reportSubmit',-1,'bindsubmit',26,'class',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,28,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,29,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(x5,c8)
if(_oz(z,30,e,s,gg)){c8.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(oV,x5)
}
oV.wxXCkey=1
_(hG,hU)
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx23_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
_ai(xC,x[3],e_,x[1],1,36)
xC.pop()
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2],x[3]],ic:[]}
d_[x[4]]={}
d_[x[4]]["tag-list"]=function(e,s,r,gg){
var z=gz$gwx23_3()
var b=x[4]+':tag-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_tags.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx23_3()
return r
}
e_[x[4]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["wish-content"]=function(e,s,r,gg){
var z=gz$gwx23_4()
var b=x[5]+':wish-content'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviesub/_wish-content.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=_oz(z,4,e,s,gg)
var hG=_gd(x[5],cF,e_,d_)
if(hG){
var oH=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[5],1,297)
}
oD.wxXCkey=1
}
else{oB.wxVkey=2
var cI=_n('view')
_rz(z,cI,'class',5,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',6,e,s,gg)
var aL=_v()
_(oJ,aL)
var tM=_oz(z,8,e,s,gg)
var eN=_gd(x[5],tM,e_,d_)
if(eN){
var bO=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[5],1,808)
var lK=_v()
_(oJ,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
var oP=_v()
_(lK,oP)
var xQ=_oz(z,11,e,s,gg)
var oR=_gd(x[5],xQ,e_,d_)
if(oR){
var fS=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[5],1,887)
}
lK.wxXCkey=1
_(cI,oJ)
var cT=_v()
_(cI,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
var t1=_oz(z,15,cW,oV,gg)
var e2=_gd(x[5],t1,e_,d_)
if(e2){
var b3=_1z(z,14,cW,oV,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[5],1,1091)
return oX
}
cT.wxXCkey=2
_2z(z,12,hU,e,s,gg,cT,'item','index','index')
var o4=_v()
_(cI,o4)
var x5=_oz(z,17,e,s,gg)
var o6=_gd(x[5],x5,e_,d_)
if(o6){
var f7=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[5],1,1179)
_(oB,cI)
}
var xC=_v()
_(r,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx23_4()
var cF=e_[x[5]].i
_ai(cF,x[6],e_,x[5],1,1)
_ai(cF,x[7],e_,x[5],1,30)
_ai(cF,x[2],e_,x[5],1,58)
cF.pop()
cF.pop()
cF.pop()
return r
}
e_[x[5]]={f:m3,j:[],i:[],ti:[x[6],x[7],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/_list-delete.wxml'] = [$gwx23, './pages/moviesub/_list-delete.wxml'];else __wxAppCode__['pages/moviesub/_list-delete.wxml'] = $gwx23( './pages/moviesub/_list-delete.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/_movie.wxml'] = [$gwx23, './pages/moviesub/_movie.wxml'];else __wxAppCode__['pages/moviesub/_movie.wxml'] = $gwx23( './pages/moviesub/_movie.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/_tags.wxml'] = [$gwx23, './pages/moviesub/_tags.wxml'];else __wxAppCode__['pages/moviesub/_tags.wxml'] = $gwx23( './pages/moviesub/_tags.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/_wish-content.wxml'] = [$gwx23, './pages/moviesub/_wish-content.wxml'];else __wxAppCode__['pages/moviesub/_wish-content.wxml'] = $gwx23( './pages/moviesub/_wish-content.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviesub/_list-delete.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../scripts/tpl");module.exports=e.extends({key:"ListDelete",data:{deleteOpen:!1,deleteMapping:{},deleteList:[]},constructor:function(){e.apply(this,arguments)},bindEvent:function(){this.page.tapDeleteButton=this.tapDeleteButton.bind(this),this.page.tapDeleteRadio=this.tapDeleteRadio.bind(this),this.page.deleteInitData=this.deleteInitData.bind(this),this.page.startDeleteBefore=this.startDeleteBefore.bind(this)},tapDeleteButton:function(){var e=this.data.deleteOpen;this.deleteInitData(!e)},tapDeleteRadio:function(e){var t=e.currentTarget.dataset.key,i=this.data,a=i.deleteMapping,n=i.deleteList;if(a[t]=!a[t],a[t])n.push(t);else{var s=n.findIndex((function(e){return e===t}));s>-1&&n.splice(s,1)}this.setData({deleteMapping:a,deleteList:n})},startDeleteBefore:function(){var e=this.data.deleteList;this.page.startDelete(e)},deleteInitData:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.setData({deleteMapping:{},deleteList:[],deleteOpen:e})}})}();
},{isPage:false,isComponent:false,currentFile:'pages/moviesub/_list-delete.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviesub/_share-constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={TAG_TYPE:{point:3,buy:4,hot:6},VIEWED_ST:{notSee:0,hasSaw:1},UGC_TYPE:{11:"movie",74:"discussion"},SCORE_TEXT:["超烂啊","超烂啊","超烂啊","比较差","比较差","一般般","一般般","比较好","比较好","棒极了","完美"],CREDITS_TYPE:{1:"演员",2:"导演",3:"副导演",4:"编剧",5:"制片人",6:"监制",7:"原创音乐",8:"摄影",9:"剪辑",10:"艺术指导",11:"美术设计",12:"服装设计",13:"化妆",14:"特效",15:"视觉效果",16:"武术指导",17:"翻译",18:"特别顾问"},versionImage:{v3d:{url:"https://s0.pipi.cn/wxapp/images/tag_movie_3D@2x.png",width:38},imax:{url:"https://s0.pipi.cn/wxapp/images/tag_movie_IMAX@2x.png",width:60},"v3d imax":{url:"https://s0.pipi.cn/wxapp/images/tag_movie_3D_IMAX@2x.png",width:96}},defaultAvatar:"https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png",logoImage:"https://obj.pipi.cn/festatic/common/image/585b999457909c05b379a9db681f1cc9.png",logoImage2:"https://obj.pipi.cn/festatic/common/image/a768ade9964ae8d3a2d9cbe027603c66.png",movieHonorImg:"https://obj.pipi.cn/festatic/common/image/339a4585d4461093901eba6836b123ef.png",movieOneWord:"https://obj.pipi.cn/festatic/common/image/9b8ad760c6d6c4c2e55383c92f1b1441.png",topBgImage:"https://obj.pipi.cn/festatic/common/image/6b0d05fa7b4651d24b540c737aa0f3af.png",reputationCardImg:"https://obj.pipi.cn/festatic/common/image/49e76d739815ed81465bd9cf24c591e5.png",reputationBGImg:{1:"https://obj.pipi.cn/festatic/common/image/db44a50391b7f63edf8f1f21bf8685c5.png",2:"https://obj.pipi.cn/festatic/common/image/c70f628c0662cec0a47918de62dcd657.png",3:"https://obj.pipi.cn/festatic/common/image/24618009c1b7117e202a875ac44939d8.png",4:"https://obj.pipi.cn/festatic/common/image/d00d5838949d1fefbe6687852eb36530.png"},tagBGImg:"https://p1.meituan.net/scarlett/c9ea134969a85bb07d008b7b9bbe9b9930590.png",tintStarImg:"https://obj.pipi.cn/festatic/common/image/4ea0f61df9d179326319c5e29acefca7.png",grayStarImg:"https://obj.pipi.cn/festatic/common/image/b6733482d1d0ea24a5b60db83b67b27e.png",leftMarkImage:"https://obj.pipi.cn/festatic/common/image/956b70e9cd975b31317f3c8eb7a6fcee.png",rightMarkImage:"https://obj.pipi.cn/festatic/common/image/cd7a09f918d6f678d2656af1ce6384d4.png"}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviesub/_share-constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviesub/scripts/_artifacts_api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},e=getApp(),r=e.require("scripts/movie"),n=e.getPropSafely("$user.userId",e,0),i={token:e.getPropSafely("$user.token",e,"")},o={artifactsListApi:"/review/user/"+n+"/artifacts.json"},a={ci:e.$location.city?e.$location.city.id:1,uuid:e.$uuid,channelId:e.channelId};module.exports={getArtifactsList:function(r,n,s,c){var u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"all";return e.request().get(o.artifactsListApi).query(t({objType:r,actionType:n,limit:s,offset:c,tag:u},a)).header(i).host("api").end().then((function(t){return t&&t.body&&t.body.data}))},deleteArtifactsList:function(r,n,s,c){return e.request().delete(o.artifactsListApi).query(t({objType:r,actionType:n,objectIds:s,commentIds:c},a)).header(i).host("api").end().then((function(t){return t&&t.body&&t.body.data}))},artifactsList:function(t){return t.forEach((function(t){t.ver&&(t.version=r.versionList(t.ver,2)),t.imgUrl&&(t.imgUrl=e.img(t.imgUrl,132,192)),t.comment?(t.comment.starArray=e.star(t.comment.score),t.comment.content=t.comment.content.trim().split("\n")[0]):t.comment={content:"快来写评论吧",starArray:new Array(5).fill("empty")}})),t},getTagsList:function(r,n){return e.request().get("/review/user/tags.json").query(t({objType:r,actionType:n},a)).header(i).host("api").end().then((function(t){return t&&t.body&&t.body.data||{}}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviesub/scripts/_artifacts_api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviesub/scripts/video-util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../scripts/utils");module.exports={numFormat:function(e){return e?e<1e4?e:e<1e5?(e/1e4).toFixed(1)+"万":e<999e4?parseInt(e/1e4)+"万":"999+万":0},playFromt:function(e){return e<1e4?e:e<999e4?(e/1e4).toFixed(1)+"万":"999+万"},createData:function(t){var r=Date.now();return e.formatDate(new Date(t),new Date(t).getFullYear()<new Date(r).getFullYear()?"yyyy-MM-dd hh:mm":"MM-dd hh:mm")},playDur:function(e){var t=parseInt(e/3600),r=parseInt(e%3600/60),n=e%60<10?"0"+e%60:e%60;return t>0?t+":"+(r<10?"0"+r:r)+":"+n:r+":"+n},compare:function(e){return function(t,r){return t[e]-r[e]}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviesub/scripts/video-util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviesub/static/_const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={ARTIFACTS_TYPE:{MOVIE_TYPE:0,TELEPLAY_TYPE:1,VARIETY_TYPE:2,ALL_TYPE:4},ACTION_TYPE:{WISH_TYPE:0,WATCHED_TYPE:2}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviesub/static/_const.js'});$gwx23_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_0 || [];
function gz$gwx23_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[7],[3,'fixedClass']],[3,' page']])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'t1total']],[[7],[3,'t2total']]])
Z([[2,'>'],[[7],[3,'t1total']],[1,0]])
Z([3,'myReplyTap'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'myComment']],[3,'score']]],[[2,'!'],[[7],[3,'isHasMyComment']]]],[1,'reply'],[1,'editreply']])
Z([3,'b_bhy76d38'])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'click_type',[[2,'?:'],[[2,'!'],[[7],[3,'isHasMyComment']]],[1,'write'],[1,'edit']]]])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'myComment']],[3,'score']],[[6],[[7],[3,'myComment']],[3,'content']]],[[2,'||'],[[6],[[7],[3,'myComment']],[3,'score']],[[7],[3,'isHasMyComment']]]])
Z([[2,'||'],[[6],[[7],[3,'myComment']],[3,'score']],[1,0]])
Z([3,'b_movie_ng320cvk_mv'])
Z([a,[3,'{ movie_id: '],[[7],[3,'movieId']],[3,' }']])
Z([3,'tag-list'])
Z([[7],[3,'isShowAllTag']])
Z([[7],[3,'isShowLatestTag']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'hotTags',[[7],[3,'hotTags']]],[[8],'topicAnimation',[[7],[3,'topicAnimation']]]],[[8],'isOverLines',[[7],[3,'isOverLines']]]],[[8],'isTagSwitchOn',[[7],[3,'isTagSwitchOn']]]],[[8],'topicImgAnimation',[[7],[3,'topicImgAnimation']]]],[[8],'clientWidth',[[7],[3,'clientWidth']]]],[[8],'hotTagsPre',[[7],[3,'hotTagsPre']]]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'tag',[[7],[3,'tag']]]])
Z([3,'tag'])
Z([[7],[3,'isHasMyComment']])
Z([[7],[3,'myComment']])
Z([a,[3,'comment-'],[[6],[[7],[3,'myComment']],[3,'id']]])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z([1,true])
Z(z[22])
Z([[2,'?:'],[[2,'>'],[[2,'+'],[[6],[[7],[3,'hotComments']],[3,'length']],[[6],[[7],[3,'comments']],[3,'length']]],[1,0]],[1,false],[1,true]])
Z([[9],[[8],'index',[1,0]],[[8],'status',[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hotComments']],[[2,'>'],[[6],[[7],[3,'hotComments']],[3,'length']],[1,0]]],[[2,'==='],[[7],[3,'tag']],[1,0]]])
Z([3,'comment'])
Z([[7],[3,'hotComments']])
Z([3,'id_index'])
Z([[7],[3,'comment']])
Z([a,z[19][1],[[6],[[7],[3,'comment']],[3,'id']]])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[22])
Z([[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'comments']],[3,'length']],[1,1]]])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'status',[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'comments']],[[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]]],[[2,'!=='],[[7],[3,'tag']],[1,0]]])
Z(z[27])
Z([[7],[3,'comments']])
Z(z[29])
Z(z[30])
Z([a,z[19][1],z[31][2]])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[22])
Z(z[36])
Z(z[37])
Z([[7],[3,'hasMore']])
Z([[7],[3,'isHasNothingTag']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasMore']]],[[2,'>'],[[7],[3,'t2total']],[1,0]]])
Z([3,'dialog-short-comment'])
Z([3,'commentDialog'])
Z([[7],[3,'chooseCommentCid']])
Z([[7],[3,'commentUserId']])
Z([3,'commentBottomModal'])
Z(z[20])
Z(z[21])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'pointIndex']])
Z([[7],[3,'chooseTopicId']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_0=true;
var x=['./pages/moviesub/comment.wxml','../movie/_tag.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_0_1()
var oH=e_[x[0]].i
var cI=e_[x[0]].j
_ai(oH,x[1],e_,x[0],1,1)
var lK=_n('view')
_rz(z,lK,'class',0,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',1,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,2,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,3,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'view',['catchtap',4,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,8,e,s,gg)){oV.wxVkey=1
var cW=_n('comment-star')
_rz(z,cW,'score',9,e,s,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
_(cT,hU)
}
fS.wxXCkey=1
cT.wxXCkey=1
cT.wxXCkey=3
_(lK,oR)
var oX=_mz(z,'view',['data-view_bid',10,'data-view_lab',1],[],e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',12,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,13,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,14,e,s,gg)){t1.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
_(oX,lY)
var e2=_v()
_(oX,e2)
var b3=_oz(z,16,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],1,2890)
_(lK,oX)
var aL=_v()
_(lK,aL)
if(_oz(z,17,e,s,gg)){aL.wxVkey=1
var o6=_mz(z,'comment',['comment',18,'id',1,'isComing',2,'isLogin',3,'isOverflowEllipsis',4,'isShowHotQuality',5,'noborder',6,'valLab',7],[],e,s,gg)
_(aL,o6)
}
var tM=_v()
_(lK,tM)
if(_oz(z,26,e,s,gg)){tM.wxVkey=1
var f7=_v()
_(tM,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'comment',['comment',30,'id',1,'isComing',2,'isLogin',3,'isOverflowEllipsis',4,'isShowHotQuality',5,'noborder',6,'valLab',7],[],o0,h9,gg)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,28,c8,e,s,gg,f7,'comment','index','id_index')
}
var eN=_v()
_(lK,eN)
if(_oz(z,38,e,s,gg)){eN.wxVkey=1
var aDB=_v()
_(eN,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_mz(z,'comment',['comment',42,'id',1,'isComing',2,'isLogin',3,'isOverflowEllipsis',4,'isShowHotQuality',5,'noborder',6,'valLab',7],[],bGB,eFB,gg)
_(oHB,oJB)
return oHB
}
aDB.wxXCkey=4
_2z(z,40,tEB,e,s,gg,aDB,'comment','index','id_index')
}
var bO=_v()
_(lK,bO)
if(_oz(z,50,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(lK,oP)
if(_oz(z,51,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(lK,xQ)
if(_oz(z,52,e,s,gg)){xQ.wxVkey=1
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(r,lK)
var fKB=_mz(z,'dialog',['customClass',53,'id',1],[],e,s,gg)
_(r,fKB)
var cLB=_mz(z,'bottomModal',['cid',55,'commentUserId',1,'id',2,'isComing',3,'isLogin',4,'isNeedScroll',5,'pointIndex',6,'tag',7],[],e,s,gg)
_(r,cLB)
var oJ=_v()
_(r,oJ)
if(_oz(z,63,e,s,gg)){oJ.wxVkey=1
var hMB=_mz(z,'yoda-slider',['bind:sliderEvent',64,'id',1,'title',2],[],e,s,gg)
_(oJ,hMB)
}
_ic(x[2],e_,x[0],e,s,r,gg);
oJ.wxXCkey=1
oJ.wxXCkey=3
oH.pop()
cI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/comment.wxml'] = [$gwx23_XC_0, './pages/moviesub/comment.wxml'];else __wxAppCode__['pages/moviesub/comment.wxml'] = $gwx23_XC_0( './pages/moviesub/comment.wxml' );
	;__wxRoute = "pages/moviesub/comment";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/comment.js";define("pages/moviesub/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},o=require("../../scripts/store"),a=require("../../scripts/user-task/utils").userView,s=require("../../scripts/movie"),i=s.getFixedTag,n=s.getTagAndTopic,m=s.commentv2_layered,r=s.comment_batch,h=(s.comment,s.topic_layered),c=s.topic_batch,d=require("../movie/scripts/comment"),g=d.formatTagNumber,l=d.formatTopicMarkRed,u=require("../movie/_comment"),f=u.formatComments,p=u.screen,v=getApp(),T=["超烂啊","超烂啊","超烂啊","比较差","比较差","一般般","一般般","比较好","比较好","棒极了","完美"];v.MoviePage({val_cid:"c_mini_movie_comment",data:{tags:[],hotTags:[],theme:v.$theme,topTipShow:!1,firstComing:!1,fixedClass:"",isHasNothingTag:!1,avatar:"https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png",offset:0,limit:10,isShowAllTag:!1,isShowLatestTag:!1,tagName:"全部",isOverLines:!1,clientWidth:v.systemInfoSync().windowWidth,isTagSwitchOn:!1,chooseCommentCid:0,pointIndex:0,commentUserId:0,chooseTopicId:"",total:0},backupComments:[],onLoad:function(t){this.options=t;var e=t.tagName||"全部",o=Number(t.tagType)||1;this.setData({movieId:t.movieId,movieName:t.movieName,tag:t.tag||0,isComing:"true"===t.isComing,tagName:e,tagType:o}),wx.setNavigationBarTitle({title:"猫眼短评-"+t.movieName}),a({type:1,pageType:10,objectId:t.movieId,viewTime:0}),this.getUserAvatar(),this.getTagsList(),this.changeTagGetdata(t.tag,e,o)},getUserAvatar:function(){var t=v.getUser(),e=v.getPropSafely("avatarUrl",t,this.data.avatar);e=v.img(e,42,42),this.userAvatar=e},onShow:function(){this.setData({ci:v.$location.city&&v.$location.city.id||0,uId:v.$user.userId||""});var t=v.getUser(),e=v.getPropSafely("wxUserInfo.userInfo.avatarUrl",t,this.data.avatar);this.setData({avatar:e}),this.isNeedRefresh&&(this.onPullDownRefresh(),this.setFreshStatus(!1))},setFreshStatus:function(t){this.isNeedRefresh=t},onUnload:function(){this.setFreshStatus(!1)},getCommentsBatch:function(){var e=this,o=this.data,a=o.offset,s=o.limit,i=o.hotComments;this.hotIds&&this.hotIds.length>a?r({ids:this.hotIds.slice(a,a+s).join(",")}).then((function(o){var n=f(o.data),m=[].concat(t(i),t(n));e.setData({hotComments:e.commentMarkRed(m,"newHotComments")||[],offset:a+s,hasMore:!!(e.hotIds.length>a+s)})})):this.setData({hasMore:!1})},getTopicBatch:function(){var e=this,o=this.data,a=o.offset,s=o.limit,i=o.comments,n=o.tag;this.hotIds&&this.hotIds.length>a?c({idJson:this.hotIds.slice(a,a+s),topic:n,truncatedText:!1}).then((function(o){var n=f(o.data);n=[].concat(t(i),t(n)),e.setData({comments:e.commentMarkRed(n,"hotComments")||[],offset:a+s,hasMore:!!(e.hotIds.length>a+s)})})):this.setData({hasMore:!1})},getComments:function(e,a){var s=this,i=this.data,n=i.movieId,r=i.offset,h=void 0===r?e:r,c=i.limit,d=void 0===c?10:c,g=i.ts,l=void 0===g?0:g,u=i.tag,I=void 0===u?0:u,y=(i.tagType,-1===I?0:I),C={movieId:n,level:1,userId:v.$user.userId,type:3,containSelfComment:!0,tag:y,ts:0===h?0:l,offset:h,limit:d};this.showLoading(),m(C).then((function(i){wx.hideLoading(),o.get("firstComing")||(o.set("firstComing",!0),s.stats("view","b_o6f1qe6y",{movieId:n}),s.setData({firstComing:!0})),wx.stopPullDownRefresh();var m=i.data,r=m.myComment,h=m.hotComments,c=void 0===h?[]:h,d=m.comments,g=void 0===d?[]:d,l=m.total,u=m.t2total,v=m.hotIds,y=void 0===v?[]:v,w=i.paging,x=w.hasMore,S=w.offset,_=w.limit,b=l-u,D=i.ts;s.hotIds=y,C.offset>0&&(r=s.data.myComment);var M=r&&0!==parseInt(r.movieId,10)&&0!==parseInt(r.userId,10)&&""!=r.content;M&&(r.scoreText=r.score+"分，"+T[r.score],r=f(r));var k=!(b>0||M);if(a)s.setData({myComment:r,isHasNothingTag:k}),a(r);else{0===e&&s.setData({total:s.data.tag?s.data.total:l,t1total:b,t2total:u,isHasNothingTag:k}),M&&(c=p(r.userId,c),g=p(r.userId,g)),c=f(c),g=f(g),s.backupComments=[].concat(t(s.backupComments),t(g)),S>0&&(g=[].concat(t(s.data.comments),t(g)));var A=0===I?!!(s.hotIds.length>S+_):x;s.setData({myComment:s.commentMarkRed(r),isHasMyComment:M,comments:s.commentMarkRed(g,"comments")||[],hotComments:s.commentMarkRed(c,"hotComments")||[],offset:S+_,ts:D,limit:_,hasMore:A}),a&&a()}})).catch((function(t){s.data&&s.data.comments&&s.data.comments.length?s.handleError(t):s.handleError(t,"page")}))},getTopicComments:function(e,o){var a=this,s=this.data,i=s.movieId,n=s.offset,m=void 0===n?e:n,r=s.limit,c=void 0===r?10:r,d=s.ts,g=void 0===d?0:d,l=s.tag,u={movieId:i,userId:v.$user.userId,topicId:l,ts:0===m?0:g,offset:m,limit:c,truncatedText:!1,commentType:11};this.showLoading(),h(u).then((function(s){wx.hideLoading(),wx.stopPullDownRefresh();var i=s.data,n=i.myComment,m=i.hotComments,r=void 0===m?[]:m,h=i.hotCmtIds,c=void 0===h?[]:h,d=s.paging,g=(d.hasMore,d.offset),l=d.limit,v=d.total,I=s.ts;a.hotIds=c,u.offset>0&&(n=a.data.myComment);var y=n&&0!==parseInt(n.movieId,10)&&0!==parseInt(n.userId,10)&&""!=n.content;y&&(n.scoreText=n.score+"分，"+T[n.score],n=f(n));var C=!(v>0||y);o?(a.setData({myComment:n,isHasNothingTag:C}),o(n)):(0===e&&a.setData({total:v,isHasNothingTag:C}),y&&(r=p(n.userId,r)),r=f(r),a.backupComments=[].concat(t(a.backupComments),t(r)),g>0&&(r=[].concat(t(a.data.comments),t(r))),a.setData({myComment:n?a.commentMarkRed(n):null,isHasMyComment:!!y,comments:a.commentMarkRed(r,"hotComments")||[],offset:g+l,ts:I,limit:l,hasMore:!!(a.hotIds.length>g+l)}),o&&o())})).catch((function(t){a.data&&a.data.comments&&a.data.comments.length?a.handleError(t):a.handleError(t,"page")}))},commentMarkRed:function(t,o){if(t)return Array.isArray(t)?t.length?t.map((function(t,a){return t.id_index=o+"_"+t.id+"_"+a,Array.isArray(t.content)?t:e({},t,{content:l(t.content,t.topic&&t.topic.keyWords||[])})})):[]:(Array.isArray(t.content)||(t.content=l(t.content,t.topic&&t.topic.keyWords||[])),t)},onPullDownRefresh:function(){this.getTagsList(),this.setData({ts:0,offset:0}),this.backupComments=[],this.data.tagType&&2==this.data.tagType?this.getTopicComments(0):this.getComments(0)},onReachBottom:function(){var t=this.data,e=t.tag,o=t.tagType;this.data.hasMore&&(o&&2==o?this.getTopicBatch():0===e?this.getCommentsBatch():this.getComments())},changeTag:function(t){if(this.data.topTipShow)this.setTopTipShow();else{this.showLoading();var e=t.currentTarget.dataset,o=e.tag,a=e.name,s=e.type;this.changeTagGetdata(o,a,s)}},changeTagGetdata:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=this,o=arguments[1],a=arguments[2];this.setData({tag:parseInt(t,10),tagName:o,tagType:Number(a),hasMore:!1,offset:0,ts:0},(function(){a&&2===a?e.getTopicComments(0):e.getComments(0)}))},getTagsList:function(){var t=this,e=this.data.movieId;i(e).then((function(e){var o=e.fixedTags&&e.fixedTags.length&&e.fixedTags.map((function(t){return t.count=g(t.count),t}));t.setData({tags:o||[]})})).catch((function(e){t.reportError(e)})),n(e).then((function(e){var o=e&&e.length&&e.map((function(t){return t.count=g(t.count),t}));t.setData({hotTagsPre:o||[]},(function(){t.isTagOverLines()}))})).catch((function(e){t.reportError(e)})),m({movieId:e,level:1,userId:v.$user.userId,type:3,containSelfComment:!1,tag:0,ts:0,offset:0,limit:10}).then((function(e){var o=e.data,a=o.comments,s=void 0===a?[]:a,i=o.hotComments,n=void 0===i?[]:i,m=o.total,r=o.t2total,h=m-r;t.setData({isShowAllTag:!!n.length,isShowLatestTag:!!s.length,total:t.data.tag?t.data.total:m,t1total:h,t2total:r})}))},isTagOverLines:function(){var t=this;wx.createSelectorQuery().in(this).select(".hot-tag-all").boundingClientRect((function(e){var o=e.height,a=o*(750/v.systemInfoSync().windowWidth);t.topicHeight=o,a>74&&t.setData({isOverLines:!0}),t.setData({hotTags:t.data.hotTagsPre})})).exec()},setMycomment:function(t){t?this.getComments(0,t,!0):this.getComments()},onShareAppMessage:function(){var t=this.options.movieName,e=this.data.movieId,o="/pages/moviesub/comment?"+v.shareParams(this.options),a="pages/movie/index?redirect="+(o=encodeURIComponent(o));return this.stats("b_movie_oqxq5bqt_mc",{movie_id:e}),{title:"看完《"+t+"》，猫眼观众这样说",path:a}},myReplyTap:function(t){var e=this;this.data.topTipShow?this.setTopTipShow():(this.setFreshStatus(!0),wx.getNetworkType({success:function(t){"none"!=t.networkType?null!=e.data.diy?wx.navigateTo({url:e.data.diy.reviewPage+"?movieId="+e.data.movieId+"&required=comment"}):v.checkLogin({warn:"写短评前请先登录",success:function(){wx.navigateTo({url:"/pages/reviewsub/review?movieId="+e.data.movieId+"&required=comment"})}}):v.page().toast("网络异常，请检查网络")}}))},showTip:function(){var t=this;this.stats("b_8rl66ne5",{movie_id:this.data.movieId}),this.stats("view","b_o6f1qe6y",{movie_id:this.data.movieId}),this.selectComponent("#commentDialog").show({hideCallback:function(){t.stats("b_3m3zd3mr")}})},setTopTipShow:function(){var t=this.data.movieId;this.stats("view",this.data.topTipShow?"b_3m3zd3mr":"b_o6f1qe6y",{movieId:t}),this.setData({fixedClass:this.data.topTipShow?"":"_fixed",topTipShow:!this.data.topTipShow})},closePop:function(){var t=this.data.movieId;this.stats("b_3m3zd3mr",{movieId:t}),this.setData({topTipShow:!1,firstComing:!1,fixedClass:""})},stopBubble:function(t){t.stopPropagation()},showLoading:function(){wx.showLoading({title:"数据加载中",mask:!0})},openCommentModal:function(t){var e=this,o=t.cid,a=t.me,s=t.index,i=t.user,n=t.ugcType,m=t.topicId,r=t.isNeedScroll,h=void 0!==r&&r;this.setData({chooseCommentCid:o,pointIndex:a?-1:s,commentUserId:i,chooseUgcType:n,chooseTopicId:m,isNeedScroll:h},(function(){e.selectComponent("#commentBottomModal").handleBottomModalShow()}))},closeCommentModal:function(){this.selectComponent("#commentBottomModal").closeBottomModal()},syncApproveStatus:function(t){var e=t.id,o=t.status,a=t.newUpCount,s=this.selectComponent("#comment-"+e);s&&s.resetComment(o,a)},reloadPageData:function(){this.setData({ts:0,offset:0}),this.data.tagType&&2===this.data.tagType?this.getTopicComments(0):this.getComments(0)},toggleTagShowAll:function(){var t=this.data,e=t.isTagSwitchOn,o=t.movieId,a=e?v.rpx2px(66):this.topicHeight,s=e?0:-180,i=e?2:1;this.stats("b_movie_jh8yadgk_mc",{movie_id:o,style:i}),this.stats("view","b_movie_jh8yadgk_mv",{movie_id:o,style:i});var n=wx.createAnimation({duration:300,timingFunction:"ease",delay:0});n.height(a).step();var m=wx.createAnimation({duration:300,timingFunction:"ease",delay:0});m.rotate(s).step(),this.setData({isTagSwitchOn:!e,topicAnimation:n.export(),topicImgAnimation:m.export()})},deleteCallback:function(){this.reloadPageData()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/comment.js'});require("pages/moviesub/comment.js");$gwx23_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_1 || [];
function gz$gwx23_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'starDynamics']])
Z([[7],[3,'simpleStar']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_1=true;
var x=['./pages/moviesub/components/star/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_1_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(r,oPB)
if(_oz(z,1,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/components/star/_index.wxml'] = [$gwx23_XC_1, './pages/moviesub/components/star/_index.wxml'];else __wxAppCode__['pages/moviesub/components/star/_index.wxml'] = $gwx23_XC_1( './pages/moviesub/components/star/_index.wxml' );
	;__wxRoute = "pages/moviesub/components/star/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/components/star/_index.js";define("pages/moviesub/components/star/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var a=t.apply(this,arguments);return new Promise((function(t,r){return function n(e,s){try{var i=a[e](s),o=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(o).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(o)}("next")}))}}var a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},r=getApp();r.MovieComponent({properties:{starSt:{type:Boolean,value:!1},positionOffset:{type:Number,value:0}},data:{starDynamics:!1,starDynamicsData:{startX:0,startY:0,num:0},isLongTab:!1,simpleStar:!1,ranNum:["o1","red2","f1","g4","b5","y6","f4","g3","red5"]},created:function(){},ready:function(){},detached:function(){},methods:{longTabStar:function(n){var e=this;return t(regeneratorRuntime.mark((function s(){return regeneratorRuntime.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:r.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var r=t(regeneratorRuntime.mark((function t(){var r,s,i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.detail.x,s=n.detail.y+e.data.positionOffset,i=a({},e.data.starDynamicsData,{startX:r,startY:s}),t.next=5,e.setData({starDynamicsData:i,starDynamics:!0});case 5:o=setInterval((function(){wx.vibrateShort({}),e.data.starDynamics?(e.data.starDynamicsData.num<999?i=a({},e.data.starDynamicsData,{num:e.data.starDynamicsData.num+1}):(i=a({},e.data.starDynamicsData,{num:"999+"}),clearInterval(o)),e.setData({starDynamicsData:i})):clearInterval(o)}),100);case 6:case"end":return t.stop()}}),t,e)})));return function(){return r.apply(this,arguments)}}()});case 1:case"end":return s.stop()}}),s,e)})))()},touchEnd:function(){this.data.starDynamics&&this.setData({starDynamics:!1,isLongTab:!0})},starVideo:function(n){var e=this;return t(regeneratorRuntime.mark((function s(){var i,o,c,u,f;return regeneratorRuntime.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return(i=r.page())&&i.singlePageToast(),o=e.data.starSt,c=n.detail.x,u=n.detail.y+e.data.positionOffset,f=a({},e.data.starDynamicsData,{startX:c,startY:u}),s.next=8,e.setData({starDynamicsData:f});case 8:r.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var r=t(regeneratorRuntime.mark((function t(){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setData({isLogin:!0}),e.data.isLongTab?(e.setData({isLongTab:!1}),o||e.triggerEvent("postStar",{})):o?(r=a({},e.data.starDynamicsData,{num:0}),e.setData({starDynamicsData:r}),e.triggerEvent("deleteStar",{})):(e.createAni2(),wx.vibrateShort({}),e.triggerEvent("postStar",{}));case 2:case"end":return t.stop()}}),t,e)})));return function(){return r.apply(this,arguments)}}()});case 9:case"end":return s.stop()}}),s,e)})))()},createAni2:function(){for(var t=this,a=[],r=["red","b","f","g","y","o"],n=0;n<9;n++)a.push(""+r[Math.floor(6*Math.random())]+(Math.floor(6*Math.random())+1));this.setData({simpleStar:!0,ranNum:a},(function(){setTimeout((function(){t.setData({simpleStar:!1})}),500)}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/moviesub/components/star/_index.js'});require("pages/moviesub/components/star/_index.js");$gwx23_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_2 || [];
function gz$gwx23_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'photosMap']],[[7],[3,'type']]]],[[2,'!'],[[6],[[6],[[7],[3,'photosMap']],[[7],[3,'type']]],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_2=true;
var x=['./pages/moviesub/photo.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_2_1()
var aRB=e_[x[0]].j
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
tSB.wxXCkey=1
aRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/photo.wxml'] = [$gwx23_XC_2, './pages/moviesub/photo.wxml'];else __wxAppCode__['pages/moviesub/photo.wxml'] = $gwx23_XC_2( './pages/moviesub/photo.wxml' );
	;__wxRoute = "pages/moviesub/photo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/photo.js";define("pages/moviesub/photo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../scripts/utils"),i=(t=e)&&t.__esModule?t:{default:t},a=getApp();a.MoviePage({val_cid:"c_uae3od3",data:{types:[],index:0,type:0,photosMap:{},previewMap:{}},onLoad:function(t){var e=this;this.options=t;var i=t.movieName,a=t.movieId,o=t.type,n=void 0===o?0:o;wx.setNavigationBarTitle({title:i}),this.loading(!0),this.setData({movieId:a,type:+n},(function(){e.getTypes(),e.getPhotos()}))},onPullDownRefresh:function(){this.getTypes(),this.getPhotos()},onShareAppMessage:function(){var t=this.options.movieName,e=this.data,a=e.movieId,o=e.type,n={path:i.default.forwardShareURL("pages/moviesub/photo?movieId="+a+"&movieName="+t+"&type="+o),title:t+"的视频和剧照"};return this.stats("b_movie_y8yj9hb7_mc"),n},typeChangeHandler:function(t){var e=t.currentTarget.dataset.index||t.detail.current;e=+e||0,this.setData({index:e,type:this.data.types[e].type}),this.data.photosMap[this.data.type]||this.getPhotos()},getTypes:function(){var t=this;return a.request().get("/mmdb/movie/photos/"+this.options.movieId+"/types.json").header({"content-type":"application/json"}).query({channelId:a.channelId}).host("api").end().then((function(e){e.body.data.types.length&&t.stats("view","b_movie_qwichfqm_mv"),t.setData({types:e.body.data.types})})).catch(this.handleError.bind(this,"page"))},getPhotos:function(){var t=this,e=this.data.type;return a.request().get("/mmdb/movie/photos/"+this.options.movieId+"/list.json").header({"content-type":"application/json"}).query({type:e,channelId:a.channelId}).host("api").end().then((function(i){t.loading(!1),wx.stopPullDownRefresh();var o=t.data,n=o.photosMap,s=o.previewMap,p=o.index,r=[];n[e]=i.body.data.photos.map((function(t){return t.tlink=a.img(t.tlink,100,100),t.olink=a.img(t.olink.replace(/\/w\.h/,""),{w:750,e:0,c:0}),r.push(t.olink),t})),s[e]=r,t.setData({index:p,photosMap:n,previewMap:s},(function(){return t.viewReport()}))})).catch(this.handleError.bind(this))},imagePreview:function(t){var e=t.currentTarget.dataset.url,i=this.data,a=i.previewMap,o=i.type;wx.previewImage({current:e,urls:a[o]})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/photo.js'});require("pages/moviesub/photo.js");$gwx23_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_3 || [];
function gz$gwx23_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'previews']])
Z([3,'pageScroll'])
Z([1,false])
Z([3,'page'])
Z([1,true])
Z([[7],[3,'scrollTop']])
Z(z[2])
Z([a,[3,'scroll-view-container '],[[2,'?:'],[[7],[3,'isSinglePage']],[1,''],[1,'scroll-view-container-bottom']]])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'videoInfo']],[3,'fixedHeight']],[3,'rpx']])
Z([3,'video-info'])
Z([[7],[3,'movieId']])
Z([3,'external-card-movie'])
Z(z[10])
Z([3,'deleteStar'])
Z([3,'postStar'])
Z([[6],[[6],[[7],[3,'previews']],[[7],[3,'current']]],[3,'isApprove']])
Z(z[0])
Z([3,'id'])
Z([3,'changeVideo'])
Z([a,[3,'preview one-px-border-bottom '],[[2,'?:'],[[2,'=='],[[7],[3,'current']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([3,'preview-info'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'type']],[[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'预告片']]])
Z(z[23])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
Z([[7],[3,'isShowTaskCountDown']])
Z([[7],[3,'activityId']])
Z([3,'task-countdown'])
Z(z[32])
Z([[7],[3,'isStartCountDown']])
Z([3,'preview'])
Z([[7],[3,'taskCountDown']])
Z([[7],[3,'taskScore']])
Z([[7],[3,'videoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_3=true;
var x=['./pages/moviesub/preview.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_3_1()
var bUB=e_[x[0]].j
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
var fYB=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',1,'bounces',1,'class',2,'enhanced',3,'scrollTop',4,'throttle',5],[],e,s,gg)
var cZB=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',9,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,10,e,s,gg)){o2B.wxVkey=1
var c3B=_mz(z,'movie-card',['isLogin',-1,'externalCardMovie',11,'movieId',1],[],e,s,gg)
_(o2B,c3B)
}
var o4B=_mz(z,'star',['bind:deleteStar',13,'bind:postStar',1,'starSt',2],[],e,s,gg)
_(h1B,o4B)
o2B.wxXCkey=1
o2B.wxXCkey=3
_(cZB,h1B)
var l5B=_v()
_(cZB,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'view',['bindtap',18,'class',1,'data-index',2],[],e8B,t7B,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,21,e8B,t7B,gg)){oBC.wxVkey=1
}
var fCC=_n('view')
_rz(z,fCC,'class',22,e8B,t7B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,23,e8B,t7B,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,24,e8B,t7B,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,fCC)
oBC.wxXCkey=1
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,16,a6B,e,s,gg,l5B,'item','index','id')
_(fYB,cZB)
var oFC=_mz(z,'star',['bind:deleteStar',25,'bind:postStar',1,'starSt',2],[],e,s,gg)
_(fYB,oFC)
_(oVB,fYB)
}
var xWB=_v()
_(r,xWB)
if(_oz(z,28,e,s,gg)){xWB.wxVkey=1
var cGC=_mz(z,'yoda-slider',['bind:sliderEvent',29,'id',1,'title',2],[],e,s,gg)
_(xWB,cGC)
}
var oXB=_v()
_(r,oXB)
if(_oz(z,32,e,s,gg)){oXB.wxVkey=1
var oHC=_mz(z,'task-countdown',['activityId',33,'id',1,'isShowTaskCountDown',2,'isStart',3,'pageSource',4,'taskCountDown',5,'taskScore',6,'videoId',7],[],e,s,gg)
_(oXB,oHC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/preview.wxml'] = [$gwx23_XC_3, './pages/moviesub/preview.wxml'];else __wxAppCode__['pages/moviesub/preview.wxml'] = $gwx23_XC_3( './pages/moviesub/preview.wxml' );
	;__wxRoute = "pages/moviesub/preview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/preview.js";define("pages/moviesub/preview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../scripts/yao"),i=require("./scripts/video-util"),a=require("../../scripts/md5"),r=require("../../scripts/videoCount").videoCount,o=require("../../scripts/user-task/utils").userTask,n=getApp(),s={1:"预告片",2:"制作特辑",3:"MV",4:"片段/彩蛋"};n.MoviePage({val_cid:"c_mini_previewpage",data:{hadAlertNetworkType:void 0,isShowTaskCountDown:!1,taskCountDown:0,taskScore:0,activityId:0,isStartCountDown:!1,isSinglePage:n.isSinglePage,scrollTop:-1},onLoad:function(a){var r=this;this.options=a,a.from&&(this.val_val={custom:{from:a.from}}),a.utm_source&&(n._forceMovieCinemaLocate=!0),a.support&&this.stats("view","b_movie_3jwpx9ph_mv",{custom:{type:"friends",support:a.support,source:"card"}}),this.showShareTimeline(),this.options.taskCountDown&&this.setData({isShowTaskCountDown:!0}),this.setData(a),this.getVideoMaxHeight(),n.request().get("/mmdb/movie/"+this.data.movieId+"/videos.json").header({"content-type":"application/json",uuid:n.$uuidV2,channelId:n.channelId}).query({videoId:this.data.videoId,token:n.$user.token}).host("api").decrawler().then((function(a){var o=a.body,d=0;o.vlist=o.vlist.map((function(t,e){if(t.isVertical=!!(t.height&&t.width&&t.height>t.width),t.du=t.tm,t.tm=r.secondsToTime(t.tm),t.count=i.playFromt(t.count),t.type=s[t.type],t.approveShow=i.numFormat(t.approve),t.pubTime=r.createTimeFormat(t.createdTime),t.normalImg=n.img(t.img,{w:220,h:136}),t.isVertical){var a=136*(t.width/t.height);t.verticalImg=n.img(t.img,{w:a,h:136})}return r.data.videoId&&t.id==r.data.videoId&&(d=e),t})),r.data.videoId||(d=0);var h=o.vlist.length>d?o.vlist[d]:{};r.refreshVideoInfo(h),r.setData({movieVO:o.movieVO,previews:o.vlist,current:d,videoId:o.vlist[d].id},(function(){e.setDone(t({},r._yao,{path:r.route})),r.countPlus()})),r.setTitle()})).catch(this.handleError.bind(this,"page")),n.systemInfo().then((function(t){r.setData({height:t.windowHeight-225})})).catch((function(t){r.reportError(t)}))},getVideoMaxHeight:function(){var t=n.systemInfoSync(),e=(t.windowWidth,n.px2rpx(t.statusBarHeight)+86),i=n.px2rpx(t.screenHeight),a=Math.floor(2*(i-e)/3);this.VideoMaxHeight=a},onUnload:function(){if(this.isPlaying){this.isPlaying=!1;var t=this.data.videoId;o.pauseMovie(3,t)}this.clearPlayTimer(),this.canCommitStats&&this.commitStats()},onShow:function(){this.canCommitStats=!0},onHide:function(){this.pauseVideo(),this.noListenNetwork(),this.commitStats(),this.canCommitStats=!1},refreshVideoInfo:function(t){var e,i=n.px2rpx(t.width),a=n.px2rpx(t.height),r=t.height>t.width,o={width:i,isVertical:r,height:e=r?a>this.VideoMaxHeight?this.VideoMaxHeight:a:n.px2rpx(225),fixedHeight:e};this.setData({videoInfo:o,scrollTop:0})},secondsToTime:function(t){var e=function(t){return t<10?"0"+t:t.toString()};return e(parseInt(t/60,10))+":"+e(parseInt(t%60,10))},commitStats:function(){var t=this.data,e=t.current,i=t.previews;if(i){var a=i[e],r=a.currentTime,o=a.duration,s=a.du,d=a.playTime,h=a.id,u=r?Math.round(r):0,c=o?Math.round(o):s,p=d?Math.round(d):0,v=Math.floor(100*(p/c).toFixed(2)),l=v>90;if(p>0){var m={user_id:n.$user.userId,trailer_id:h,trailer_play_time:u,trailer_time:c,custom:{channel:n.channelId,id:h,elapsed:p,percent:v,finished:l,autoplay:"",trailer_time:c}};this.stats("view","b_movie_8cskscyn_mv",m)}}},changeVideo:function(t){var e=this.data.videoId;o.pauseMovie(3,e),this.changeCurrent(t.currentTarget.dataset.index)},changeCurrent:function(t){var e=this;this.clearPlayTimer(),this.commitStats(),t!==this.data.current&&this.refreshVideoInfo(this.data.previews[t],t),this.setData({current:t,videoId:this.data.previews[t].id},(function(){e.countPlus();var i=e.data.previews[t].id;e.stats("b_fb4li6os",{type:"",productid:i,index:t,custom:{channel:n.channelId,style:"preview",id:i}})})),this.setTitle()},setTitle:function(){wx.setNavigationBarTitle({title:this.data.movieVO.name})},playEvent:function(){this.isPlaying=!0;var t=this.data.videoId;this.stats("b_movie_ddm07nt2_mc",{custom:{video_id:this.data.videoId}});var e=this.data.isStartCountDown,i=this.options.taskCountDown;!e&&i&&this.setData({isStartCountDown:!0}),this.listenNetwork(),o.playMovie(t),this.initPlayTimer()},endedEvent:function(){this.isPlaying=!1;var t=1+parseInt(this.data.current,10);t<this.data.previews.length&&this.changeCurrent(t),this.clearPlayTimer()},timeupdate:function(t){var e=t.detail,i=e.currentTime,a=e.duration,r=this.data,o=r.current,n=r.previews;n[o].currentTime=i,n[o].duration=a},initPlayTimer:function(){var t=this.data,e=t.current,i=t.previews,a=i[e].playTime,r=void 0===a?0:a;this.data.playTimer=setInterval((function(){r++,i[e].playTime=r}),1e3)},clearPlayTimer:function(){clearTimeout(this.data.playTimer)},pauseEvent:function(){this.isPlaying=!1,this.clearPlayTimer();var t=this.data.videoId;o.pauseMovie(3,t)},errorEvent:function(){},playVideo:function(){wx.createVideoContext("previewVideo").play()},pauseVideo:function(){wx.createVideoContext("previewVideo").pause()},listenNetwork:function(){var t=this;this.data.hadAlertNetworkType||this.getNetworkType(),this.data.interval||(this.data.interval=setInterval((function(){t.data.hadAlertNetworkType?t.noListenNetwork():t.getNetworkType()}),3e3))},noListenNetwork:function(){clearInterval(this.data.interval)},getNetworkType:function(){var t=this;wx.getNetworkType({success:function(e){var i=e.networkType;t.data&&t.data.networkType&&"wifi"!=t.data.networkType.toLowerCase()||"wifi"==i.toLowerCase()||(t.pauseVideo(),t.noListenNetwork(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==n.$theme?"#333":"#02BB00",success:function(e){e.confirm&&t.playVideo()},complete:function(){t.setData({hadAlertNetworkType:!0})}})),t.setData({networkType:i})}})},postStar:function(){this.starRequest(1)},deleteStar:function(){this.starRequest(0)},starRequest:function(e){var a=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(r,o){try{var n=e[r](o),s=n.value}catch(t){return void i(t)}if(!n.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function r(){var o,s,d,h,u,c;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=a.data,s=o.previews,d=o.current,h=s[d].approve,a.stats("b_movie_itzcwz48_mc",{type:e?1:0,custom:{type:"like",id:s[d].id}}),s[d].approve=e?h+1:h>1?h-1:0,s[d].approveShow=i.numFormat(s[d].approve),s[d].isApprove=!s[d].isApprove,a.setData({previews:s}),r.next=9,a.prepareCommonParam();case 9:return u=r.sent,c=t({},u,{videoId:s[d].id,feedType:3,approved:e}),r.abrupt("return",n.request().post("/review/common/feed/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(c).host("api").risk().then().catch((function(t){a.reportError(t)})));case 12:case"end":return r.stop()}}),r,a)})))()},prepareCommonParam:function(){var t=Date.now(),e=Math.floor(96*Math.random()+5),i="method=GET&token="+n.$user.token+"&timestamp="+t+"&User-Agent=wxapp&index="+e+"&channelId="+n.channelId+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",r=a(i);return{token:n.$user.token,sign:r}},onShareAppMessage:function(t){var e=this.data,i=e.movieId,a=e.videoId,r=this.data.previews[this.data.current].img,o="/pages/moviesub/preview?movieId="+i+"&videoId="+a+"&share=1&"+n.shareParams()+"&support=2",s="pages/movie/index?redirect="+encodeURIComponent(o),d=this.getShareTitle();if("button"===t.from){var h=t.target.dataset,u=h.val_bid,c=h.val_lab;u&&this.stats(u,c)}else this.stats("b_movie_08k8zefo_mc");return{title:d,path:s,imageUrl:n.img(r,{w:430,h:336,l:void 0}),reportParams:{movieId:i,shareType:2,contentId:a}}},onShareTimeline:function(){var t=this.data,e=t.movieId,i=t.videoId,a=this.data.previews[this.data.current],r=a.tl,o=a.img,s="movieId="+e+"&videoId="+i+"&share=1&"+n.shareParams()+"&support=2";return{title:r||this.getShareTitle(),query:s,imageUrl:n.img(o,{w:200,h:200})}},getShareTitle:function(){var t=this.data.movieVO,e=t.name,i=t.wish;return["《"+e+"》预告片",i?i+"人想看":"",t.pubdesc].filter((function(t){return!!t})).join("，")},createTimeFormat:function(t){if(!t)return"";var e=(new Date).getFullYear(),i=t.split("-");return e===parseInt(i[0],10)?i[1]&&i[2]?i[1]+"-"+i[2]:"":i.join("-")},countPlus:function(){var t=this,e=this.data,i=e.videoId,a=e.movieId;i&&r({videoId:i,movieId:a,typeof:3}).then().catch((function(e){return t.reportError(e)}))},pageScroll:function(t){var e=t.detail.scrollTop,i=this.data.videoInfo,a=i.isVertical,r=i.height,o=i.fixedHeight,s=n.px2rpx(225);if(a){var d=s;r>=s&&r<=this.VideoMaxHeight&&(d=o-n.px2rpx(e)),d<=s&&(d=s),d>this.VideoMaxHeight&&(d=this.VideoMaxHeight),d!==r&&d<=this.VideoMaxHeight&&this.setData(function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},"videoInfo.height",d))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/preview.js'});require("pages/moviesub/preview.js");$gwx23_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_4 || [];
function gz$gwx23_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'customNavigtaion'])
Z([3,'#000000'])
Z([[7],[3,'navigationText']])
Z([3,'movie-photo-preview'])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px']])
Z([a,[3,'celebrity-info celebrity-info-'],[[7],[3,'isUnfold']]])
Z([[2,'||'],[[6],[[7],[3,'celebrityInfo']],[3,'celebrityName']],[[6],[[7],[3,'celebrityInfo']],[3,'celebrityRoles']]])
Z([a,[3,'name-wrapper '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'celebrityInfo']],[3,'roleDetail']]],[1,'no-role'],[1,'']]])
Z([3,'name-box'])
Z([[6],[[7],[3,'celebrityInfo']],[3,'celebrityName']])
Z([[6],[[7],[3,'celebrityInfo']],[3,'celebrityRoles']])
Z([[2,'&&'],[[6],[[7],[3,'celebrityInfo']],[3,'roleDetail']],[[7],[3,'isShowUnfold']]])
Z([[6],[[7],[3,'celebrityInfo']],[3,'roleDetail']])
Z([[7],[3,'isShowRoleLine']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_4=true;
var x=['./pages/moviesub/rolePhoto.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_4_1()
var aJC=e_[x[0]].j
var tKC=_mz(z,'customnavigation',['showBackImage',-1,'id',0,'navBgColor',1,'navigationText',1],[],e,s,gg)
_(r,tKC)
var eLC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',5,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,6,e,s,gg)){xOC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',7,e,s,gg)
var hSC=_n('view')
_rz(z,hSC,'class',8,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,9,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,10,e,s,gg)){cUC.wxVkey=1
}
oTC.wxXCkey=1
cUC.wxXCkey=1
_(fQC,hSC)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,11,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
_(xOC,fQC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,12,e,s,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(eLC,oNC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,13,e,s,gg)){bMC.wxVkey=1
}
bMC.wxXCkey=1
_(r,eLC)
_ic(x[1],e_,x[0],e,s,r,gg);
aJC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/rolePhoto.wxml'] = [$gwx23_XC_4, './pages/moviesub/rolePhoto.wxml'];else __wxAppCode__['pages/moviesub/rolePhoto.wxml'] = $gwx23_XC_4( './pages/moviesub/rolePhoto.wxml' );
	;__wxRoute = "pages/moviesub/rolePhoto";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/rolePhoto.js";define("pages/moviesub/rolePhoto.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(r,o){try{var a=e[r](o),s=a.value}catch(t){return void i(t)}if(!a.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}var e=getApp(),i="https://obj.pipi.cn/festatic/common/image/95686aedc9091cd7893cc23dfac0141a.png",n="https://obj.pipi.cn/festatic/common/image/5e1bcb342f90f16d26773ce099b84bf7.png";e.MoviePage({data:{celebrityInfo:{},imageList:[],iconUrl:i,isUnfold:!1,swiperHeight:0,navigationText:"1 / 1",scrollTop:-1,currentIndex:0,isShowUnfold:!1,isShowRoleLine:!0,showDefaultImg:!1,defaultInfo:""},val_cid:"c_movie_lt64qy8n",onLoad:function(t){this.options=t,this.initNavigation(),this.initDefaultImg(),this.getSwiperHeight(),this.fetchCelebrity(),wx.showShareMenu()},initNavigation:function(){wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000"})},initDefaultImg:function(){var i=this;return t(regeneratorRuntime.mark((function t(){var n,r,o,a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=i.options.celebrity_img,t.next=3,e.wx2promiseify(wx.getImageInfo,{src:n});case 3:r=t.sent,o=i.getImgSize(r),a={img:n,height:o.height,width:o.width},i.setData({defaultInfo:a});case 7:case"end":return t.stop()}}),t,i)})))()},getImgSize:function(t){var e="100%",i="100%";return t&&t.width<250&&(e=2*t.height+"rpx",i=2*t.width+"rpx"),{height:e,width:i}},getSwiperHeight:function(){var t=e.systemInfoSync(),i=t.windowHeight-t.statusBarHeight-45;this.setData({swiperHeight:i})},fetchCelebrity:function(){var i,n=this;e.request().get("/mmdb/celebrity/movie/avatarDetail.json").host("api").header("content-type","application/x-www-form-urlencoded").query({movieId:this.options.movie_id,celebrityId:this.options.celebrity_id}).end().then((function(t){return t.body})).then((i=t(regeneratorRuntime.mark((function t(i){var r,o,a,s,c,h,f,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.data,o=i.success,a=!0,!r||!o){t.next=16;break}if(s=e.getPropSafely("images.length",r,0),c=[],!(s>0)){t.next=15;break}return a=!1,h=r.images[0],h=(h=e.img(h)).replace("http://","https://"),t.next=12,e.wx2promiseify(wx.getImageInfo,{src:h}).catch((function(t){return n.reportError(t)}));case 12:f=t.sent,d=n.getImgSize(f),c=r.images.map((function(t,i){var n={};return n.img=e.img(t),n.height=0===i?d.height:"100%",n.width=0===i?d.width:"100%",n}));case 15:n.setData({celebrityInfo:r,imageList:c,navigationText:s>0?"1 / "+s:"1 / 1"},(function(){n.isShowUnfold()}));case 16:n.setData({showDefaultImg:a});case 17:case"end":return t.stop()}}),t,n)}))),function(t){return i.apply(this,arguments)})).catch((function(t){n.setData({showDefaultImg:!0}),n.reportError(t)}))},bindLoad:function(t){var e=t.detail,i=e.height,n=void 0===i?250:i,r=e.width,o=void 0===r?250:r,a=t.currentTarget.dataset.index;if(0!==a&&o<250){var s=this.data.imageList;s[a].height=2*n+"rpx",s[a].width=2*o+"rpx",this.setData({imageList:s})}},isShowUnfold:function(){var t=this;wx.createSelectorQuery().selectAll(".role-line").boundingClientRect().exec((function(e){if(!e[0])return!1;e[0].forEach((function(e,i){var n=Math.round(e.height/24);t.setData({isShowUnfold:n>3,isShowRoleLine:!1})}))}))},onTapRole:function(){if(this.data.isShowUnfold){var t=this.options,e=t.movie_id,r=t.celebrity_id;this.data.isUnfold||this.stats("b_movie_iezjatf4_mc",{movie_id:e,custom:{celebrity_id:r}}),this.setData({isUnfold:!this.data.isUnfold,iconUrl:this.data.isUnfold?i:n,scrollTop:this.data.isUnfold?0:-1})}},bindSwiperChange:function(t){var i=this.options,n=i.movie_id,r=i.celebrity_id,o=this.data.currentIndex,a=t.detail.current,s=e.getPropSafely("celebrityInfo.images.length",this.data,0),c="right";a<o&&(c="left"),this.stats("b_movie_gwy722vw_mc",{movie_id:n,index:a,custom:{celebrity_id:r,direction:c}}),this.setData({currentIndex:a,navigationText:a+1+" / "+s})},onShareAppMessage:function(){var t=this.options,i=t.movie_id,n=t.celebrity_img,r=t.celebrity_id;this.stats("b_1ynhbq6e",{movie_id:i,custom:{celebrity_id:r}});var o=e.getPropSafely("celebrityInfo.shareInfo",this.data,{}),a="/pages/movie/movie?movieId="+i+"&celebrity_id="+r+"&celebrity_img="+n+"&"+e.shareParams(),s="pages/movie/index?redirect="+encodeURIComponent(a);return{title:o.title,path:s,imageUrl:o.linkImage}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/rolePhoto.js'});require("pages/moviesub/rolePhoto.js");$gwx23_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_5 || [];
function gz$gwx23_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_5=true;
var x=['./pages/moviesub/share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_5_1()
var lWC=e_[x[0]].j
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
}
var eZC=_mz(z,'dialog',['customClass',1,'id',1],[],e,s,gg)
_(r,eZC)
var tYC=_v()
_(r,tYC)
if(_oz(z,3,e,s,gg)){tYC.wxVkey=1
var b1C=_mz(z,'yoda-slider',['bind:sliderEvent',4,'id',1,'title',2],[],e,s,gg)
_(tYC,b1C)
}
_ic(x[1],e_,x[0],e,s,r,gg);
aXC.wxXCkey=1
tYC.wxXCkey=1
tYC.wxXCkey=3
lWC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/share.wxml'] = [$gwx23_XC_5, './pages/moviesub/share.wxml'];else __wxAppCode__['pages/moviesub/share.wxml'] = $gwx23_XC_5( './pages/moviesub/share.wxml' );
	;__wxRoute = "pages/moviesub/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/share.js";define("pages/moviesub/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}var r=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],i=!0,n=!1,o=void 0;try{for(var a,s=e[Symbol.iterator]();!(i=(a=s.next()).done)&&(r.push(a.value),!t||r.length!==t);i=!0);}catch(e){n=!0,o=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw o}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=e(require("../../scripts/draw-img")),n=e(require("./_share-constant")),o=require("../movie/constant/_index"),a=getApp(),s=a.require("scripts/movie"),d=s.movieBox,h=s.userMarkedMovieCount,x=s.markedCountType,l=a.require("scripts/canvas-blur").gaussBlur,g=a.require("scripts/wxacode-unlimit").getWxcode,u=750,c=1616,f=0;a.MoviePage({data:{loading:!0},onLoad:function(e){var t=this;this.options=e;var r=a.movieDetailShare,i=r.movie;wx.showLoading({title:"正在生成图片",mask:!0}),Promise.all([this.getMovieBox(e.movieId).catch((function(e){return t.reportError(e)})),g({pageurl:"/pages/movie/movie",scene:{movieId:e.movieId,lstype:"usershareqr"},width:120}).catch((function(e){return t.reportError(e)})),h(e.movieId,x.wantToSee).catch((function(e){return t.reportError(e)}))]).then((function(e){return t.initBgImg(i),t.generateImage(r,e)})).then((function(e){wx.hideLoading(),t.setData({showBtns:!0,shareImageUrl:e,loading:!1})})).catch((function(e){wx.hideLoading(),t.toast("生成图片失败！请稍后重试！"),setTimeout((function(){wx.navigateBack()}),2e3),t.reportError({message:"moviesub分享图生成失败",err:e})}))},initBgImg:function(e){this.setData({backgroundImage:e.img}),this.bgPromise=this.drawBgImage(e)},onUnload:function(){clearInterval(this.timer),clearInterval(this.bgTimer),this.bgImgCreater=null,this.imgCreater=null},getMovieBox:function(){return d(this.options.movieId)},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){a.saveImageToPhotosAlbum({filePath:e.data.shareImageUrl,reportParams:{shareType:6,movieId:e.options.movieId},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！")},fail:function(e){wx.hideLoading()}})},fail:function(t){e.showSettingDialog(),wx.hideLoading()}})},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},createStarArray:function(e,t,r){for(var i=[],n=0;n<5;n++){var o="full";r<=2*n?o="empty":r<2*(n+1)&&(o="half");var a="https://s0.pipi.cn/wxapp/images/star-"+o+".png";i.push({drawType:"image",x:e+30*n,y:t,zIndex:10,height:24,width:24,url:a})}return i},createBuyScoreStarArr:function(e,t,r){for(var i=[],o=[],a=0;a<5;a++){for(var s=0;s<5;s++){var d=n.default.tintStarImg;a>=s&&(d=n.default.grayStarImg),i.push({drawType:"image",x:e+12*s,y:t+64-16*a,zIndex:3,height:10,width:10,url:d})}if(o.push({drawType:"rect",x:66+e,y:t+17*a,zIndex:3,height:8,width:142,backgroundColor:"rgba(255,255,255,0.06)"}),r&&r.length-1>a){var h=Math.round(142*r[a].percent);o.push({drawType:"rect",x:66+e,y:t+17*a,zIndex:4,height:8,width:h,backgroundColor:"rgba(255,255,255,0.3)"})}}return{starImgArr:i,proportionRectArr:o}},drawBlur:function(e,t,r,i,n){var o=this;return new Promise((function(a,s){wx.canvasGetImageData({canvasId:e,x:t,y:r,width:i,height:n,success:function(d){if(d.data){for(var h=!1,x=0;x<20;x++)if(0!=d.data[x]){h=!0;break}h||o.reportError({message:"wx.canvasGetImageData - 生成数据都为0"})}var g=l(d,null,8);wx.canvasPutImageData({canvasId:e,x:t,y:r,width:i,height:n,data:g.data,success:function(e){a(e)},fail:function(e){s(e)}})},fail:function(e){s(e)}},o)}))},drawBgImage:function(e){var t=this;return new Promise((function(r,n){t.bgImgCreater||(t.bgImgCreater=new i.default(t,{useBgImage:!1,timeout:1e4,canvasId:"bgCanvas",fileType:"png",destWidth:180,destHeight:106,imgArr:[{drawType:"image",x:0,y:0,zIndex:4,height:53,width:90,sx:0,sy:0,sheight:258,swidth:440,url:e.img}]}),t.bgTimer=setInterval((function(){if(t.bgImgCreater.hasDrawComplete()){clearInterval(t.bgTimer);var e=a.isIphone?200:550;setTimeout((function(){t.drawBlur("bgCanvas",0,0,90,53).then((function(){var e=a.isIphone?100:1100;setTimeout((function(){r()}),e)})).catch((function(e){n(e)}))}),e)}}),200))}))},isShowSubtitle:function(e){return!e||!e.includes("韩语")&&!e.includes("泰语")},createMovieInfoArr:function(e,r){var i=[],s=[],d=[];i.push({drawType:"image",url:a.img(e.img,{w:212,h:304}),x:30,y:94,zIndex:10,height:304,width:212,borderRadius:16});var h=0,x=0;if(a.$user&&a.$user.token){if(e.viewedSt==n.default.VIEWED_ST.notSee)if(e.wishst){x=286;var l=a.getPropSafely("data.markedCount",r,0);d.push({drawType:"text",text:"标记了 "+l+" 部作品",x:338,y:368,zIndex:5,fontSize:24,lineHeight:34,textAlign:"left",color:"#FFFFFF"})}else x=262,d.push({drawType:"text",text:"推荐了一部作品",x:338,y:368,zIndex:5,fontSize:24,textAlign:"left",color:"#FFFFFF"});else if(e.viewedSt==n.default.VIEWED_ST.hasSaw)if(e.mysc>0)x=348,d.push({drawType:"text",text:"我评",x:338,y:368,zIndex:5,fontSize:24,lineHeight:34,textAlign:"left",color:"#FFFFFF"},{drawType:"text",text:e.mysc+"分",x:388,y:368,zIndex:5,fontSize:24,lineHeight:34,textAlign:"left",color:"#FFB400"}),i.push.apply(i,t(this.createStarArray(446,356,Number(e.mysc))));else{x=286;var g=a.getPropSafely("data.markedCount",r,0);d.push({drawType:"text",text:"标记了 "+g+" 部作品",x:338,y:368,zIndex:5,fontSize:24,lineHeight:34,textAlign:"left",color:"#FFFFFF"})}else x=262,d.push({drawType:"text",text:"推荐了一部作品",x:338,y:368,zIndex:5,fontSize:24,textAlign:"left",color:"#FFFFFF"});var u=a.getPropSafely("$user.wxUserInfo.userInfo.avatarUrl",a,n.default.defaultAvatar);s.push({drawType:"rect",x:266,y:338,zIndex:4,height:60,width:x,borderRadius:30,borderColor:"rgba(255,255,255,0.05)",backgroundColor:"rgba(255,255,255,0.05)",lineWidth:1}),i.push({drawType:"image",url:a.img(u,60,60),x:266,y:338,zIndex:5,height:60,width:60,borderRadius:30})}else h=40;e.pubDesc=e.pubDesc||"",e.publish=e.publish||"";var c=e.shortComment&&0===e.shortComment.location,p=c&&e.shortComment.icon,m=c&&e.shortComment.content,y=c?20:0,w=p?4:0,v=228+h+y;if(p){if(m){this.canvasContext.font="24px sans-serif";var A=Math.ceil(this.canvasContext.measureText(e.shortComment.content).width)+56;s.push({drawType:"rect",x:266,y:201+h,zIndex:3,height:36,width:A,borderRadius:8,backgroundColor:"rgba(0,0,0,0.15)"})}i.push({drawType:"image",url:e.shortComment.icon.url,x:266,y:201+h,zIndex:5,height:36,width:36})}else if(m){this.canvasContext.font="24px sans-serif";var I=Math.ceil(this.canvasContext.measureText(e.shortComment.content).width);i.push({drawType:"image",url:n.default.leftMarkImage,x:266,y:210+h,zIndex:5,height:10,width:12},{drawType:"image",url:n.default.rightMarkImage,x:286+I,y:210+h,zIndex:5,height:10,width:12})}if(d.push.apply(d,t(this.getMultiLineText({text:e.nm,x:266,y:110+h,zIndex:4,height:56,width:444,lineHeight:56,color:"rgba(255,255,255,0.90)",fontSize:40,textAlign:"left",fontWeight:"bold"})).concat(t(this.getMultiLineText({text:""+(this.isShowSubtitle(e.oriLang)?e.enm:""),x:266,y:170+h,zIndex:4,height:34,width:444,color:"rgba(255,255,255,0.60)",fontSize:24,textAlign:"left"})),[{drawType:"text",text:m||"",x:p?312:282,y:220+h,zIndex:4,color:p?"rgba(255,227,157,0.88)":"rgba(255,227,157,0.6)",fontSize:24,textAlign:"left"},{drawType:"text",text:e.cat,x:266,y:240+h+y+w,zIndex:4,color:"rgba(255,255,255,0.60)",fontSize:24,textAlign:"left"}],t(this.getMultiLineText({text:o.MOVIE_TYPE.MOVIE_CATEGORY.includes(e.movieType)?e.publish:(e.pubDesc?e.pubDesc+" ":"")+e.publish,x:266,y:276+h+y+w,height:34,width:444,color:"rgba(255,255,255,0.60)",zIndex:5,fontSize:24,textAlign:"left"})))),e.versionList&&e.versionList.length>0){this.canvasContext.font="24px sans-serif";for(var b=266+Math.ceil(this.canvasContext.measureText(e.cat).width)+10,T=0;T<e.versionList.length;T++){var z=e.versionList[T].tagOrigin;this.canvasContext.font="18px sans-serif";var S=Math.ceil(this.canvasContext.measureText(z).width);if(b+6+S+6>720)break;s.push({drawType:"rect",x:b,y:v,zIndex:4,height:26,width:6+S+6,backgroundColor:"rgba(0,0,0,0.18)",borderRadius:6}),d.push({drawType:"text",text:z,x:b+6,y:v+4+9,zIndex:5,color:"rgba(255,255,255,0.90)",fontSize:18,textAlign:"left"}),b=b+6+S+6+10}}return f=428,{movieImgArr:i,movieRectArr:s,movieTextArr:d}},createMovieScoreArr:function(e){var r=e.movie,i=e.wishRecords,o=e.movieHonors,s=e.reputation,d=e.recommendTagList,h=e.isShowWinning,x=e.isShowNomination,l=e.distribution,g=[],u=[],c=[],p=0,m=0;if(r.sc>0||r.wish>0){if(g.push({drawType:"image",x:48,y:20+f,zIndex:4,height:32,width:32,url:n.default.logoImage2}),c.push({drawType:"text",text:r.reputationTitleLeft,x:86,y:35+f,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.90)"},{drawType:"text",text:r.reputationTitleRight,x:700,y:35+f,zIndex:4,fontSize:24,width:460,textAlign:"right",color:"rgba(255,255,255,0.60)"}),"猫眼点映评分"!=r.scoreLabel&&r.sc){if("猫眼综合评分"===r.scoreLabel){var y=this.createReputationAndTagArr(s,d,142),w=y.repAndTagImgArr,v=y.repAndTagTextArr,A=y.offsetX;g.push.apply(g,t(w).concat(t(this.createStarArray(350-A,100+f,Number(r.scShow))))),c.push.apply(c,t(v).concat([{drawType:"text",text:"IMDb "+r.imdbScore,x:332-A,y:148+f,zIndex:4,fontSize:20,textAlign:"left",color:"rgba(255,255,255,0.60)"},{drawType:"text",text:r.scShow,x:270-A,y:108+f,zIndex:4,fontSize:44,fontWeight:"bold",textAlign:"left",color:"#FFB400"}]))}else if("猫眼购票评分"===r.scoreLabel){var I=this.createReputationAndTagArr(s,d,132),b=I.repAndTagImgArr,T=I.repAndTagTextArr,z=I.offsetX;if(g.push.apply(g,t(b)),c.push.apply(c,t(T).concat([{drawType:"text",text:r.scShow,x:312-z,y:106+f,zIndex:4,fontSize:52,fontWeight:"bold",textAlign:"right",color:"#FAAF00"}])),l&&l.length>0){var S=this.createBuyScoreStarArr(330-z,86+f,l),F=S.starImgArr,C=S.proportionRectArr;g.push.apply(g,t(F)),u.push.apply(u,t(C))}else g.push.apply(g,t(this.createStarArray(330-z,100+f,Number(r.stars))));l&&r.snum&&r.snumShow?c.push({drawType:"text",text:r.snumShow+"人评",x:312-z,y:150+f,zIndex:4,fontSize:20,textAlign:"right",color:"rgba(255,255,255,0.40)"}):l&&0!==l.length||c.push({drawType:"text",text:"评分人数小于200人",x:312-z,y:150+f,zIndex:4,fontSize:20,textAlign:"right",color:"rgba(255,255,255,0.40)"})}}else{var R=this.createReputationAndTagArr(s,d,142),M=R.repAndTagImgArr,k=R.repAndTagTextArr,D=R.offsetX;this.canvasContext.font="normal bold 44px boldface";var L=Math.ceil(this.canvasContext.measureText(r.wishShow).width)+2*r.wishShow.length,B=Math.round(375-(L+72)/2);if(g.push.apply(g,t(M)),c.push.apply(c,t(k).concat([{drawType:"text",text:r.wishShow,x:B-D,y:105+f,zIndex:4,width:L,fontSize:44,fontWeight:"bold",textAlign:"left",color:"#FFB400"},{drawType:"text",text:"人想看",x:B+L-D,y:110+f,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.80)"}])),i&&i.length>0){var E=i[0];g.push({drawType:"image",x:298-D,y:134+f,zIndex:4,height:28,width:28,url:a.img(E.avatars[0]||"",28,28),borderRadius:14}),c.push({drawType:"text",text:"想看 "+E.markTime,x:334-D,y:148+f,zIndex:4,fontSize:20,textAlign:"left",color:"rgba(255,255,255,0.60)"})}}var P=this.createMovieHonorsArr(o,r,h,x,186+f),W=P.honorsImgArr,H=P.honorsRectArr,q=P.honorsTextArr;m=P.height,g.push.apply(g,t(W)),u.push.apply(u,t(H)),c.push.apply(c,t(q)),u.push({drawType:"rect",x:24,y:f,zIndex:3,height:192+m,width:702,backgroundColor:"rgba(0,0,0,0.18)",borderRadius:16}),p=192+m+16}return f+=p,{movieScoreImgArr:g,movieScoreRectArr:u,movieScoreTextArr:c}},createReputationAndTagArr:function(e,t,r){var i=[],o=[],s=0;if(e&&e.firstWord){s=r;var d=e.movieRank<=99?e.movieRank<=9?475:469:461,h=e.movieRank<4?e.movieRank:4;i.push({drawType:"image",x:446,y:78+f,zIndex:5,height:88,width:240,url:a.img(n.default.reputationCardImg)},{drawType:"image",x:454,y:86+f,zIndex:6,height:72,width:58,url:a.img(n.default.reputationBGImg[h])}),o.push({drawType:"text",text:e.movieRank,x:d,y:135+f,zIndex:7,fontSize:26,fontWeight:"bold",textAlign:"left",color:"#FFE186"},{drawType:"text",text:"TOP",x:464,y:105+f,zIndex:7,fontSize:18,textAlign:"left",color:"rgba(255,229,150,0.70)"},{drawType:"text",text:e.firstWord,x:522,y:106+f,zIndex:7,fontSize:20,textAlign:"left",color:"rgba(255,238,193,0.70)"},{drawType:"text",text:e.secondWord,x:522,y:136+f,zIndex:7,fontSize:22,fontWeight:"bold",textAlign:"left",color:"#FFF4BD"})}else if(t.content){s=r;var x=t.count?t.left:t.content;this.canvasContext.font="normal bold 24px boldface";var l=Math.ceil(this.canvasContext.measureText(x).width),g=Math.ceil(this.canvasContext.measureText(t.count).width);i.push({drawType:"image",x:446,y:82+f,zIndex:5,height:80,width:240,url:a.img(n.default.tagBGImg)}),o.push({drawType:"text",text:t.count||"",x:466+l+4,y:127+f,zIndex:6,fontSize:24,textAlign:"left",color:"#FFA016"},{drawType:"text",text:x,x:466,y:127+f,zIndex:6,fontSize:24,textAlign:"left",color:"rgba(255,241,205,0.80)"},{drawType:"text",text:t.right||"",x:466+l+4+g+4,y:127+f,zIndex:6,fontSize:24,textAlign:"left",color:"rgba(255,241,205,0.80)"})}return{repAndTagImgArr:i,repAndTagTextArr:o,offsetX:s}},createMovieHonorsArr:function(e,t,r,i,o){var s=[],d=[],h=[],x=0;if(e&&e.festivalName){x=70,s.push({drawType:"image",x:66,y:16+o,zIndex:6,height:26,width:26,url:a.img(n.default.movieHonorImg)}),d.push({drawType:"rect",x:44,y:o,zIndex:5,height:56,width:662,borderRadius:12,backgroundColor:"rgba(0,0,0,0.12)"}),h.push({drawType:"text",text:e.festivalName+" "+e.prizeDesc,x:104,y:28+o,zIndex:6,fontSize:24,textAlign:"left",color:"rgba(255,250,223,0.70)"});var l=0;if(i){this.canvasContext.font="normal bold 24px boldface";var g=Math.ceil(this.canvasContext.measureText(e.nomCount+"次提名").width);h.push({drawType:"text",text:e.nomCount+"次提名",x:678,y:28+o,zIndex:6,fontSize:24,textAlign:"right",color:"rgba(255,255,255,0.60)"}),l=g+10}r&&h.push({drawType:"text",text:e.awardCount+"次获奖",x:678-l,y:28+o,zIndex:6,fontSize:24,textAlign:"right",color:"rgba(255,255,255,0.60)"})}else t.shortComment&&1===t.shortComment.location&&t.shortComment.content&&(x=70,s.push({drawType:"image",x:66,y:16+o,zIndex:6,height:26,width:26,url:a.img(n.default.movieOneWord)}),d.push({drawType:"rect",x:44,y:o,zIndex:5,height:56,width:662,borderRadius:12,backgroundColor:"rgba(0,0,0,0.12)"}),h.push({drawType:"text",text:t.shortComment.content,x:104,y:28+o,zIndex:6,fontSize:24,textAlign:"left",color:"rgba(255,250,223,0.70)"}));return{honorsImgArr:s,honorsRectArr:d,honorsTextArr:h,height:x}},createMovieBoxArr:function(e){var t=[],r=[],i=16;if(e&&e.box&&e.box.num){var n=e.box,o=void 0===n?{}:n,a=e.others,s=void 0===a?[]:a,d=0,h=0,x=128,l=0,g=this.getNumAndUnit(o.num),u=g.num,c=g.unit;this.canvasContext.font="normal bold 40px boldface";var p=Math.ceil(this.canvasContext.measureText(o.num).width);if(s.length>0){l=24,o.boxAchievement&&(d=18,h=34,r.push({drawType:"text",text:o.boxAchievement,x:48,y:125+f,zIndex:4,fontSize:24,textAlign:"left",color:"#FFF4BD"})),r.push({drawType:"text",text:o.title,x:48,y:37+f,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.80)"},{drawType:"text",text:u,x:48,y:82+f,zIndex:4,fontSize:40,textAlign:"left",color:"#FFFFFF",fontWeight:"bold"},{drawType:"text",text:c,x:48+p+8-26,y:85+f,zIndex:4,fontSize:26,textAlign:"left",color:"rgba(255,255,255,0.90)"});var m=s[0];this.canvasContext.font="normal bold 24px boldface";var y=this.canvasContext.measureText(m.title).width,w=this.canvasContext.measureText(m.num).width,v=y,A=w;if(s.length>1){l=0;var I=s[1],b=this.canvasContext.measureText(I.title).width,T=this.canvasContext.measureText(I.num).width;A=w>T?w:T,v=y>b?y:b,r.push({drawType:"text",text:I.title,x:702-A-16-v,y:91+f+d,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.90)"},{drawType:"text",text:I.num,x:702,y:91+f+d,zIndex:4,fontSize:24,textAlign:"right",color:"rgba(255,255,255,0.90)"})}r.push({drawType:"text",text:m.title,x:702-A-16-v,y:39+f+d+l,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.90)"},{drawType:"text",text:m.num,x:702,y:39+f+d+l,zIndex:4,fontSize:24,textAlign:"right",color:"rgba(255,255,255,0.90)"})}else{x=96;var z=12;o.boxAchievement&&(d=6,z=0,h=14,r.push({drawType:"text",text:o.boxAchievement,x:48,y:73+f,zIndex:4,fontSize:24,textAlign:"left",color:"#FFF4BD"})),r.push({drawType:"text",text:o.title,x:48,y:37+f+z,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.80)"},{drawType:"text",text:u,x:672,y:48+f+d,zIndex:4,fontSize:40,textAlign:"right",color:"#FFFFFF",fontWeight:"bold"},{drawType:"text",text:c,x:676,y:51+f+d,zIndex:4,fontSize:26,textAlign:"left",color:"rgba(255,255,255,0.90)"})}t.push({drawType:"rect",x:24,y:f,zIndex:3,height:x+h,width:702,backgroundColor:"rgba(0,0,0,0.18)",borderRadius:16}),i=x+h+30}return f+=i,{boxTextArr:r,boxRectArr:t}},createMovieDraArr:function(e,r){var i=[],n=[];return r&&r.content&&(i.push({drawType:"image",url:a.img(r.url),x:120,y:22+f,zIndex:4,height:32,width:32}),n.push({drawType:"text",text:r.content,x:158,y:37+f,zIndex:4,color:"rgba(255,255,255,0.80)",fontSize:26,textAlign:"left"})),n.push.apply(n,[{drawType:"text",text:"简介",x:30,y:36+f,zIndex:3,fontSize:34,lineHeight:48,fontWeight:"bold",textAlign:"left",color:"#FFFFFF"}].concat(t(this.getMultiLineText({text:e.dra,x:32,y:97+f,zIndex:3,width:686,height:100,color:"#FFFFFF",fontSize:30,padding:6,lineHeight:50,textAlign:"left",isDra:!0})))),f+=182,{draImgArr:i,draTextArr:n}},createCelebritiesArr:function(e){var r=[],i=[],n=[],o=0;if(e&&e.length>0){o=408,n.push({drawType:"text",text:"演职人员",x:30,y:45+f,zIndex:4,fontSize:34,fontWeight:"bold",textAlign:"left",color:"#FFFFFF"},{drawType:"text",text:"全部 "+e.length+" 人",x:184,y:46+f,zIndex:4,fontSize:24,textAlign:"left",color:"rgba(255,255,255,0.60)"});for(var s=0;s<e.length&&s<5;s++){var d=e[s],h=a.img(d.avatar,{w:256,h:380,e:1,c:1,l:0});if(r.push({drawType:"image",url:h,x:30+142*s,y:92+f,zIndex:4,height:190,width:128,borderRadius:16}),d.still){var x=a.img(d.still,{w:136,h:136});i.push({drawType:"rect",x:96+142*s,y:222+f,zIndex:5,height:72,width:72,borderRadius:16,backgroundColor:"#F9F9F9"}),r.push({drawType:"image",url:x,x:98+142*s,y:224+f,zIndex:6,height:68,width:68,borderRadius:16})}n.push.apply(n,t(this.getMultiLineText({text:d.cnm,x:30+142*s,y:322+f,zIndex:4,height:25,width:128,color:"#FFFFFF",fontSize:24,lineHeight:24,textAlign:"center"}))),n.push.apply(n,t(this.getMultiLineText({text:d.desc,x:30+142*s,y:362+f,zIndex:4,height:25,width:128,color:"rgba(255,255,255,0.60)",fontSize:24,lineHeight:24,textAlign:"center"})))}}return f+=o,{celebrityImgArr:r,celebrityRectArr:i,celebrityTextArr:n}},createQRCodeArr:function(e){var t=[{drawType:"image",x:30,y:25+f,zIndex:4,height:90,width:90,url:e}],r=[{drawType:"rect",x:0,y:f,zIndex:3,height:140,width:u,backgroundColor:"#F9F9F9"}],i=[{drawType:"text",text:"猫眼电影",x:150,y:49+f,zIndex:4,fontSize:26,textAlign:"left",color:"#222222"},{drawType:"text",text:"长按前往购票/查看更多",x:150,y:91+f,zIndex:4,fontSize:26,textAlign:"left",color:"#222222"}];return f+=140,{qrCodeImgArr:t,qrCodeRectArr:r,qrCodeTextArr:i}},generateImage:function(e,i){var s=this,d=r(i,3),h=d[0],x=d[1],l=d[2],g=e.movie,p=e.movieHonors,m=e.isShowWinning,y=e.isShowNomination,w=e.tipsIntro,v=e.distribution,A=e.recommendTagList,I=e.reputation,b=e.celebrities,T=e.wishRecords;this.canvasContext=wx.createCanvasContext("shareImageCanvas");var z=this.createMovieInfoArr(g,l),S=z.movieImgArr,F=void 0===S?[]:S,C=z.movieRectArr,R=void 0===C?[]:C,M=z.movieTextArr,k=void 0===M?[]:M,D=this.createMovieScoreArr({movie:g,wishRecords:T,movieHonors:p,reputation:I,recommendTagList:A,isShowWinning:m,isShowNomination:y,distribution:v}),L=D.movieScoreImgArr,B=void 0===L?[]:L,E=D.movieScoreRectArr,P=void 0===E?[]:E,W=D.movieScoreTextArr,H=void 0===W?[]:W,q=o.MOVIE_TYPE.MOVIE_CATEGORY.includes(g.movieType)?this.createMovieBoxArr(h):{},O=q.boxTextArr,N=void 0===O?[]:O,_=q.boxRectArr,V=void 0===_?[]:_,U=this.createMovieDraArr(g,w),G=U.draImgArr,X=void 0===G?[]:G,Y=U.draTextArr,Q=void 0===Y?[]:Y,$=this.createCelebritiesArr(b),j=$.celebrityImgArr,Z=void 0===j?[]:j,K=$.celebrityRectArr,J=void 0===K?[]:K,ee=$.celebrityTextArr,te=void 0===ee?[]:ee,re=this.createQRCodeArr(x),ie=re.qrCodeImgArr,ne=void 0===ie?[]:ie,oe=re.qrCodeRectArr,ae=void 0===oe?[]:oe,se=re.qrCodeTextArr,de=void 0===se?[]:se;c=f,this.setData({shareImageCanvasHeight:c});var he={activityId:"803C73CDAB2C8F16CA48F06FA3E59AF8",activityKey:"N8aeQYfsP9Xp0zFptdArms+MePdruya3",drawData:{width:u,height:c,imgArr:[{drawType:"image",x:296,y:24,zIndex:5,height:46,width:158,url:a.img(n.default.logoImage,{w:158,h:46})}].concat(t(F),t(B),t(Z),t(ne),t(X)),rectArr:[{drawType:"rect",x:0,y:0,zIndex:2,height:c,width:u,lineWidth:1,borderRadius:0,backgroundColor:g.backgroundColor,borderColor:g.backgroundColor}].concat(t(R),t(P),t(V),t(J),t(ae)),avatarArr:[],circleArr:[],textArr:[].concat(t(k),t(H),t(N),t(te),t(de),t(Q)),lineArr:[],shapeArr:[]}};return a.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(he).end().then((function(e){return e.body})).then(function(){var e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(n,o){try{var a=t[n](o),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function e(t){var r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=5;break}return e.next=3,s.downloadPromise(t.data);case 3:return r=e.sent,e.abrupt("return",r);case 5:return e.abrupt("return","");case 6:case"end":return e.stop()}}),e,s)})));return function(t){return e.apply(this,arguments)}}())},getMultiLineText:function(e){var t=e.text,r=e.lineHeight,i=e.zIndex,n=void 0===i?9:i,o=e.fontSize,a=e.color,s=e.textAlign,d=e.x,h=e.y,x=e.width,l=e.height,g=e.list,u=void 0===g?[]:g,c=e.isDra,f=void 0!==c&&c,p=(r=r||1.1*o)-o,m=h+p/2,y=0,w=!1;for("center"===s?d+=x/2:"right"===s&&(d+=x);m<h+l-o&&!w;){var v=m+p+o>h+l-o,A=this.getLineText(y,t,x,o,v,f),I=A.drawText,b=A.endIndex,T=A.isEnd;u.push({drawType:"text",text:I,x:d,y:m,zIndex:n,fontSize:o,lineHeight:r,textAlign:s,color:a}),m+=p+o,w=T,y=b}return u},getLineText:function(e,t,r,i){var n=arguments.length>4&&void 0!==arguments[4]&&arguments[4],o=arguments.length>5&&void 0!==arguments[5]&&arguments[5];this.canvasContext.font=i+"px sans-serif";for(var a=Math.floor(r/i)+e,s=this.canvasContext.measureText(t.substring(e,a)).width>=r,d=s;d===s&&(s||!(a>t.length));)a+=s?-1:1,d=this.canvasContext.measureText(t.substring(e,a)).width>=r;var h=a>t.length,x=s||h?a:a-1;n&&!h&&(x-=1);var l=t.substring(e,x),g=/[a-zA-Z]/.test(l);if(o)if(g){x-=3;for(var u=0;u<l.length;u++){var c=/[a-zA-Z]/.test(t.substring(x-1,x));if(!c){0===u&&(x-=1),l=t.substring(e,x);break}x-=1}}else l=(l=l.replace(/\s*/g,"")).replace(/“/g,'"').replace(/”/g,'"');return n&&x<t.length&&(l+="..."),{drawText:l,endIndex:x,isEnd:h}},getNumAndUnit:function(e){var t=0,r="";return-1!==e.indexOf("万亿")?(t=e.substring(0,e.length-2),r="万亿"):-1!==e.indexOf("亿")?(t=e.substring(0,e.length-1),r="亿"):-1!==e.indexOf("万")?(t=e.substring(0,e.length-1),r="万"):(t=e,r=""),{num:t,unit:r}},downloadPromise:function(e){return new Promise((function(t,r){/^((http|wxfile):\/\/tmp)/.test(e)?t(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t(e.tempFilePath)},fail:function(e){r(e)}})}))},showCrawlerVerify:function(e){var t=this;wx.hideLoading(),this.setData({showSlideVerify:!0},(function(){t.Slider=t.selectComponent("#slider"),t.Slider.showSlider({requestCode:e,showCloseBtn:!1})}))},sliderVerifyEvent:function(e){1===e.detail.status?(mtsi.verifySuccess(),wx.showLoading({title:"正在生成图片",mask:!0})):this.toast("验证失败，请稍后再试")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/share.js'});require("pages/moviesub/share.js");$gwx23_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_6 || [];
function gz$gwx23_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([[6],[[7],[3,'exception']],[3,'errMsg']])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[6],[[7],[3,'exception']],[3,'visible']])
Z([[7],[3,'tabIndex']])
Z([3,'selectTabEvent'])
Z([3,'no-active'])
Z([3,'shows-active-class'])
Z([3,'tab-class'])
Z([3,'tab-number'])
Z([[7],[3,'tabs']])
Z([3,'title-text'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'wishShows']]],[[8],'noItemListsDesc',[1,'暂无内容']]],[[8],'total',[[7],[3,'wishTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'hasMore',[[7],[3,'wishHasMore']]]],[[8],'tagList',[[7],[3,'wishTags']]]],[[8],'activeIndex',[[7],[3,'wishActiveIndex']]]])
Z([3,'wish-content'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,1]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'watchedShows']]],[[8],'noItemListsDesc',[1,'暂无内容']]],[[8],'total',[[7],[3,'watchedTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'hasMore',[[7],[3,'watchedHasMore']]]],[[8],'tagList',[[7],[3,'watchedTags']]]],[[8],'activeIndex',[[7],[3,'watchedActiveIndex']]]],[[8],'watched',[[7],[3,'watched']]]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_6=true;
var x=['./pages/moviesub/shows.wxml','./_wish-content.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_6_1()
var x3C=e_[x[0]].i
var o4C=e_[x[0]].j
_ai(x3C,x[1],e_,x[0],1,1)
var h7C=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,h7C)
var o8C=_mz(z,'tab',['activeIndex',4,'bind:selectTabEvent',1,'noActiveClass',2,'specialActiveClass',3,'tabClass',4,'tabNumberClass',5,'tabs',6,'tilteClass',7],[],e,s,gg)
_(r,o8C)
var f5C=_v()
_(r,f5C)
if(_oz(z,12,e,s,gg)){f5C.wxVkey=1
var c9C=_v()
_(f5C,c9C)
var o0C=_oz(z,14,e,s,gg)
var lAD=_gd(x[0],o0C,e_,d_)
if(lAD){
var aBD=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
c9C.wxXCkey=3
lAD(aBD,aBD,c9C,gg)
gg.f=cur_globalf
}
else _w(o0C,x[0],1,465)
}
var c6C=_v()
_(r,c6C)
if(_oz(z,15,e,s,gg)){c6C.wxVkey=1
var tCD=_v()
_(c6C,tCD)
var eDD=_oz(z,17,e,s,gg)
var bED=_gd(x[0],eDD,e_,d_)
if(bED){
var oFD=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
tCD.wxXCkey=3
bED(oFD,oFD,tCD,gg)
gg.f=cur_globalf
}
else _w(eDD,x[0],1,716)
}
_ic(x[2],e_,x[0],e,s,r,gg);
f5C.wxXCkey=1
c6C.wxXCkey=1
x3C.pop()
o4C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/shows.wxml'] = [$gwx23_XC_6, './pages/moviesub/shows.wxml'];else __wxAppCode__['pages/moviesub/shows.wxml'] = $gwx23_XC_6( './pages/moviesub/shows.wxml' );
	;__wxRoute = "pages/moviesub/shows";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/shows.js";define("pages/moviesub/shows.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("./static/_const"),e=getApp(),a=require("./scripts/_artifacts_api"),i=require("./_list-delete"),s=0,h=1,T={0:t.ARTIFACTS_TYPE.MOVIE_TYPE,2:t.ARTIFACTS_TYPE.TELEPLAY_TYPE,3:t.ARTIFACTS_TYPE.VARIETY_TYPE};e.MoviePage({data:{wishOffset:0,limit:10,wishTotal:0,wishHasMore:!1,watchedOffset:0,watchedTotal:0,watchedHasMore:!1,wishTag:"all",watchedTag:"all",tabs:[{name:"想看"},{name:"看过"}],tabIndex:s,wishActiveIndex:0,watchedActiveIndex:0,watched:t.ACTION_TYPE.WATCHED_TYPE,flag:!1,exception:{visible:!1,type:0,errMsg:""}},onLoad:function(t){var e=t.title,a=t.index;a=Number(a),wx.setNavigationBarTitle({title:e}),this.setData({index:a,exception:{visible:!1,type:0,errMsg:""}}),this.initData(T[a])},initData:function(e){this.getTagsList(e,t.ACTION_TYPE.WISH_TYPE),this.getTagsList(e,t.ACTION_TYPE.WATCHED_TYPE),this.data.visible&&this.getWishList(e,t.ACTION_TYPE.WISH_TYPE,0,"all",!0,!0)},onShow:function(){this.listDelete=new i({page:this}),this.selectArtifactsType(!1,!1),this.setData({flag:!0})},getTag:function(t){var e=t.currentTarget.dataset,a=e.index,i=e.tag;this.isTabType(s)&&a!==this.data.wishActiveIndex&&(this.setData({wishActiveIndex:a,wishTag:i,wishOffset:0}),this.selectArtifactsType(!0,!1)),this.isTabType(h)&&a!==this.data.watchedActiveIndex&&(this.setData({watchedActiveIndex:a,watchedTag:i,watchedOffset:0}),this.selectArtifactsType(!0,!1))},selectTabEvent:function(t){this.setData({tabIndex:t.detail.index}),this.listDelete=new i({page:this}),this.data.flag&&(this.setData({flag:!1}),this.selectArtifactsType(!1,!1))},selectArtifactsType:function(e,a){this.isTabType(s)&&this.selectActionType(t.ACTION_TYPE.WISH_TYPE,this.data.wishOffset,this.data.wishTag,e,a),this.isTabType(h)&&this.selectActionType(t.ACTION_TYPE.WATCHED_TYPE,this.data.watchedOffset,this.data.watchedTag,e,a)},selectActionType:function(t,e,a,i,s){this.getWishList(T[this.data.index],t,e,a,i,s)},getTagsList:function(e,i){var s=this;a.getTagsList(e,i).then((function(e){var a=e.tagList,h=void 0===a?[]:a;i===t.ACTION_TYPE.WISH_TYPE&&s.setData({wishTags:h}),i===t.ACTION_TYPE.WATCHED_TYPE&&s.setData({watchedTags:h})})).catch((function(t){s.reportError(t)}))},getWishList:function(t,e,i,s,h,T){var c=this;this.loading(T),a.getArtifactsList(t,e,this.data.limit,i,s).then((function(t){var e=t.paging,i=t.itemList;if(i=a.artifactsList(i),0===c.data.tabIndex){var s=h?[]:c.data.wishShows||[];c.setData({wishShows:s.concat(i),wishTotal:e.total,wishHasMore:e.hasMore,wishOffset:c.data.wishOffset+c.data.limit})}if(1===c.data.tabIndex){var T=h?[]:c.data.watchedShows||[];c.setData({watchedShows:T.concat(i),watchedTotal:e.total,watchedHasMore:e.hasMore,watchedOffset:c.data.watchedOffset+c.data.limit})}c.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){c.errorHandlder(t)}))},onReachBottom:function(){this.getMoreList()},getMoreList:function(){this.isTabType(s)&&this.data.wishHasMore&&this.selectActionType(t.ACTION_TYPE.WISH_TYPE,this.data.wishOffset,this.data.wishTag,!1,!1),this.isTabType(h)&&this.data.watchedHasMore&&this.selectActionType(t.ACTION_TYPE.WATCHED_TYPE,this.data.watchedOffset,this.data.watchedTag,!1,!1)},onPullDownRefresh:function(){this.listDelete=new i({page:this}),this.isTabType(s)&&(this.setData({wishOffset:0}),this.selectActionType(t.ACTION_TYPE.WISH_TYPE,this.data.wishOffset,this.data.wishTag,!0,!1)),this.isTabType(h)&&(this.setData({watchedOffset:0}),this.selectActionType(t.ACTION_TYPE.WATCHED_TYPE,this.data.watchedOffset,this.data.watchedTag,!0,!1))},startDelete:function(e){this.isTabType(s)&&this.deleteArtifactList(T[this.data.index],t.ACTION_TYPE.WISH_TYPE,e),this.isTabType(h)&&this.deleteArtifactList(T[this.data.index],t.ACTION_TYPE.WATCHED_TYPE,e)},deleteArtifactList:function(t,e,i){var s=this,h=[];this.data.watched&&this.data.watchedShows&&(h=this.data.watchedShows.filter((function(t){return i.indexOf(t.objId)>-1&&t.comment&&t.comment.id})).map((function(t){return t.comment.id}))),a.deleteArtifactsList(t,e,i,h).then((function(t){t&&t.success?(s.toast("已删除"),s.onPullDownRefresh()):s.toast("啊哦，系统出错了，请重新再试")})).catch((function(t){s.toast("啊哦，系统出错了，请重新再试"),s.reportError(t)}))},isTabType:function(t){return this.data.tabIndex===t},errorHandlder:function(t){this.reportError(t),t&&"networkError"===t.errType?this.setData({exception:{visible:!0,type:2,errMsg:"网络开小差"}}):this.setData({exception:{visible:!0,type:1,errMsg:"抱歉，好像迷路了"}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/shows.js'});require("pages/moviesub/shows.js");$gwx23_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_7 || [];
function gz$gwx23_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[7],[3,'tabIndex']])
Z([3,'selectTabEvent'])
Z([3,'private-class'])
Z([[7],[3,'tabs']])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'movies']]],[[8],'watched',[[7],[3,'watched']]]],[[8],'noItemListsDesc',[1,'暂无看过的电影']]],[[8],'total',[[7],[3,'movieTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'showToast',[1,true]]],[[8],'hasMore',[[7],[3,'movieHasMore']]]])
Z([3,'wish-content'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,1]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'teleplays']]],[[8],'watched',[[7],[3,'watched']]]],[[8],'noItemListsDesc',[1,'暂无看过的电视剧']]],[[8],'total',[[7],[3,'teleplayTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'showToast',[1,true]]],[[8],'hasMore',[[7],[3,'teleplayHasMore']]]])
Z(z[10])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,2]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'varietys']]],[[8],'watched',[[7],[3,'watched']]]],[[8],'noItemListsDesc',[1,'暂无看过的综艺']]],[[8],'total',[[7],[3,'varietyTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'showToast',[1,true]]],[[8],'hasMore',[[7],[3,'varietyHasMore']]]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_7=true;
var x=['./pages/moviesub/watched.wxml','./_wish-content.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_7_1()
var oHD=e_[x[0]].i
var fID=e_[x[0]].j
_ai(oHD,x[1],e_,x[0],1,1)
var cMD=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,cMD)
var oND=_mz(z,'tab',['activeIndex',4,'bind:selectTabEvent',1,'class',2,'tabs',3],[],e,s,gg)
_(r,oND)
var cJD=_v()
_(r,cJD)
if(_oz(z,8,e,s,gg)){cJD.wxVkey=1
var lOD=_v()
_(cJD,lOD)
var aPD=_oz(z,10,e,s,gg)
var tQD=_gd(x[0],aPD,e_,d_)
if(tQD){
var eRD=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
lOD.wxXCkey=3
tQD(eRD,eRD,lOD,gg)
gg.f=cur_globalf
}
else _w(aPD,x[0],1,339)
}
var hKD=_v()
_(r,hKD)
if(_oz(z,11,e,s,gg)){hKD.wxVkey=1
var bSD=_v()
_(hKD,bSD)
var oTD=_oz(z,13,e,s,gg)
var xUD=_gd(x[0],oTD,e_,d_)
if(xUD){
var oVD=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
bSD.wxXCkey=3
xUD(oVD,oVD,bSD,gg)
gg.f=cur_globalf
}
else _w(oTD,x[0],1,575)
}
var oLD=_v()
_(r,oLD)
if(_oz(z,14,e,s,gg)){oLD.wxVkey=1
var fWD=_v()
_(oLD,fWD)
var cXD=_oz(z,16,e,s,gg)
var hYD=_gd(x[0],cXD,e_,d_)
if(hYD){
var oZD=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
fWD.wxXCkey=3
hYD(oZD,oZD,fWD,gg)
gg.f=cur_globalf
}
else _w(cXD,x[0],1,823)
}
_ic(x[2],e_,x[0],e,s,r,gg);
cJD.wxXCkey=1
hKD.wxXCkey=1
oLD.wxXCkey=1
oHD.pop()
fID.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/watched.wxml'] = [$gwx23_XC_7, './pages/moviesub/watched.wxml'];else __wxAppCode__['pages/moviesub/watched.wxml'] = $gwx23_XC_7( './pages/moviesub/watched.wxml' );
	;__wxRoute = "pages/moviesub/watched";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/watched.js";define("pages/moviesub/watched.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("./static/_const"),e=getApp(),a=require("./scripts/_artifacts_api"),i=(e.require("scripts/movie"),require("./_list-delete"));e.MoviePage({data:{movies:[],movieOffset:0,movieLimit:10,movieTotal:0,movieHasMore:!1,teleplays:[],teleplayOffset:0,teleplayLimit:10,teleplayTotal:0,teleplayHasMore:!1,varietys:[],varietyOffset:0,varietyLimit:10,varietyTotal:0,varietyHasMore:!1,movieRequesting:!1,teleplayRequesting:!1,varietyRequesting:!1,exception:{type:0},tabIndex:0,tabs:[{name:"电影"},{name:"电视剧"},{name:"综艺"}],watched:t.ACTION_TYPE.WATCHED_TYPE},onLoad:function(){this.setData({exception:{type:0}}),this.listDelete=new i({page:this}),this.getMovieWatchedList(),this.getTeleplayWatchedList(),this.getVarietyWatchedList()},getMovieWatchedList:function(e){var i=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.movieRequesting||(this.setData({movieRequesting:!0}),!e&&this.loading(s),a.getArtifactsList(t.ARTIFACTS_TYPE.MOVIE_TYPE,t.ACTION_TYPE.WATCHED_TYPE,this.data.movieLimit,this.data.movieOffset).then((function(t){var s=t.paging,o=t.itemList;o=a.artifactsList(o);var n=e?[]:i.data.movies||[];i.setData({movies:n.concat(o),movieTotal:s.total,movieHasMore:s.hasMore,movieOffset:i.data.movieOffset+i.data.movieLimit,movieRequesting:!1}),i.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){i.setData({movieRequesting:!1}),i.data.movies&&i.handleError(t),t&&"networkError"===t.errType&&i.setData({exception:{type:2}})})))},getTeleplayWatchedList:function(e){var i=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.teleplayRequesting||(this.setData({teleplayRequesting:!0}),!e&&this.loading(s),a.getArtifactsList(t.ARTIFACTS_TYPE.TELEPLAY_TYPE,t.ACTION_TYPE.WATCHED_TYPE,this.data.teleplayLimit,this.data.teleplayOffset).then((function(t){var s=t.paging,o=t.itemList;o=a.artifactsList(o);var n=e?[]:i.data.teleplays||[];i.setData({teleplays:n.concat(o),teleplayTotal:s.total,teleplayHasMore:s.hasMore,teleplayOffset:i.data.teleplayOffset+i.data.teleplayLimit,teleplayRequesting:!1}),i.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){i.setData({teleplayRequesting:!1}),i.data.teleplays&&i.handleError(t),t&&"networkError"===t.errType&&i.setData({exception:{type:2}})})))},getVarietyWatchedList:function(e){var i=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.varietyRequesting||(this.setData({varietyRequesting:!0}),!e&&this.loading(s),a.getArtifactsList(t.ARTIFACTS_TYPE.VARIETY_TYPE,t.ACTION_TYPE.WATCHED_TYPE,this.data.varietyLimit,this.data.varietyOffset).then((function(t){var s=t.paging,o=t.itemList;o=a.artifactsList(o);var n=e?[]:i.data.varietys||[];i.setData({varietys:n.concat(o),varietyTotal:s.total,varietyHasMore:s.hasMore,varietyOffset:i.data.varietyOffset+i.data.varietyLimit,varietyRequesting:!1}),i.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){i.setData({varietyRequesting:!1}),i.data.varietys&&i.handleError(t),t&&"networkError"===t.errType&&i.setData({exception:{type:2}})})))},getMoreList:function(){0===this.data.tabIndex&&this.data.movieHasMore&&this.getMovieWatchedList(!1,!1),1===this.data.tabIndex&&this.data.teleplayHasMore&&this.getTeleplayWatchedList(!1,!1),2===this.data.tabIndex&&this.data.varietyHasMore&&this.getVarietyWatchedList(!1,!1)},onReachBottom:function(){this.getMoreList()},onPullDownRefresh:function(){this.setData({movieOffset:0,teleplayOffset:0,varietyOffset:0}),0===this.data.tabIndex&&this.getMovieWatchedList(!0),1===this.data.tabIndex&&this.getTeleplayWatchedList(!0),2===this.data.tabIndex&&this.getVarietyWatchedList(!0)},deleteWatchedArtifactList:function(e,i,s){var o=this,n=s.filter((function(t){return i.indexOf(t.objId)>-1&&t.comment&&t.comment.id})).map((function(t){return t.comment.id}));a.deleteArtifactsList(e,t.ACTION_TYPE.WATCHED_TYPE,i,n).then((function(t){t.success?(o.toast("已删除"),o.onPullDownRefresh()):(o.loading(!1),o.toast("啊哦，系统出错了，请重新再试"))})).catch((function(t){o.loading(!1),o.toast("啊哦，系统出错了，请重新再试"),o.reportError(t)}))},startDelete:function(e){0===this.data.tabIndex&&this.deleteWatchedArtifactList(t.ARTIFACTS_TYPE.MOVIE_TYPE,e,this.data.movies),1===this.data.tabIndex&&this.deleteWatchedArtifactList(t.ARTIFACTS_TYPE.TELEPLAY_TYPE,e,this.data.teleplays),2===this.data.tabIndex&&this.deleteWatchedArtifactList(t.ARTIFACTS_TYPE.VARIETY_TYPE,e,this.data.varietys)},selectTabEvent:function(t){var e=t.detail.index;this.listDelete=new i({page:this}),this.setData({tabIndex:e})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/watched.js'});require("pages/moviesub/watched.js");$gwx23_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_8 || [];
function gz$gwx23_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([[7],[3,'index']])
Z([3,'selectTabEvent'])
Z([3,'private-class'])
Z([[7],[3,'tabs']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'movies']]],[[8],'noItemListsDesc',[1,'暂无想看的电影']]],[[8],'total',[[7],[3,'movieTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'hasMore',[[7],[3,'movieHasMore']]]])
Z([3,'wish-content'])
Z([[2,'==='],[[7],[3,'index']],[1,1]])
Z([[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'teleplays']]],[[8],'noItemListsDesc',[1,'暂无想看的电视剧']]],[[8],'total',[[7],[3,'teleplayTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'hasMore',[[7],[3,'teleplayHasMore']]]])
Z(z[10])
Z([[2,'==='],[[7],[3,'index']],[1,2]])
Z([[9],[[9],[[9],[[9],[[8],'itemLists',[[7],[3,'varietys']]],[[8],'noItemListsDesc',[1,'暂无想看的综艺']]],[[8],'total',[[7],[3,'varietyTotal']]]],[[8],'ListDelete',[[7],[3,'ListDelete']]]],[[8],'hasMore',[[7],[3,'varietyHasMore']]]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_8=true;
var x=['./pages/moviesub/wish.wxml','./_wish-content.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_8_1()
var o2D=e_[x[0]].i
var l3D=e_[x[0]].j
_ai(o2D,x[1],e_,x[0],1,1)
var b7D=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,b7D)
var o8D=_mz(z,'tab',['activeIndex',4,'bind:selectTabEvent',1,'class',2,'tabs',3],[],e,s,gg)
_(r,o8D)
var a4D=_v()
_(r,a4D)
if(_oz(z,8,e,s,gg)){a4D.wxVkey=1
var x9D=_v()
_(a4D,x9D)
var o0D=_oz(z,10,e,s,gg)
var fAE=_gd(x[0],o0D,e_,d_)
if(fAE){
var cBE=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
x9D.wxXCkey=3
fAE(cBE,cBE,x9D,gg)
gg.f=cur_globalf
}
else _w(o0D,x[0],1,333)
}
var t5D=_v()
_(r,t5D)
if(_oz(z,11,e,s,gg)){t5D.wxVkey=1
var hCE=_v()
_(t5D,hCE)
var oDE=_oz(z,13,e,s,gg)
var cEE=_gd(x[0],oDE,e_,d_)
if(cEE){
var oFE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
hCE.wxXCkey=3
cEE(oFE,oFE,hCE,gg)
gg.f=cur_globalf
}
else _w(oDE,x[0],1,540)
}
var e6D=_v()
_(r,e6D)
if(_oz(z,14,e,s,gg)){e6D.wxVkey=1
var lGE=_v()
_(e6D,lGE)
var aHE=_oz(z,16,e,s,gg)
var tIE=_gd(x[0],aHE,e_,d_)
if(tIE){
var eJE=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
lGE.wxXCkey=3
tIE(eJE,eJE,lGE,gg)
gg.f=cur_globalf
}
else _w(aHE,x[0],1,759)
}
_ic(x[2],e_,x[0],e,s,r,gg);
a4D.wxXCkey=1
t5D.wxXCkey=1
e6D.wxXCkey=1
o2D.pop()
l3D.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/wish.wxml'] = [$gwx23_XC_8, './pages/moviesub/wish.wxml'];else __wxAppCode__['pages/moviesub/wish.wxml'] = $gwx23_XC_8( './pages/moviesub/wish.wxml' );
	;__wxRoute = "pages/moviesub/wish";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/wish.js";define("pages/moviesub/wish.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("./static/_const"),e=getApp(),i=require("./scripts/_artifacts_api"),a=require("./_list-delete");e.MoviePage({data:{movies:[],movieOffset:0,movieLimit:10,movieTotal:0,movieHasMore:!1,teleplays:[],teleplayOffset:0,teleplayLimit:10,teleplayTotal:0,teleplayHasMore:!1,varietys:[],varietyOffset:0,varietyLimit:10,varietyTotal:0,varietyHasMore:!1,movieRequesting:!1,teleplayRequesting:!1,varietyRequesting:!1,index:0,tabs:[{name:"电影"},{name:"电视剧"},{name:"综艺"},{name:"演出",url:"/pages/showsubs/collect/index"}],exception:{type:0}},onLoad:function(t){var e=t&&t.index;this.setData({index:Number(e)||0,exception:{type:0}}),this.listDelete=new a({page:this}),this.getMovieWishList(),this.getTeleplayWishList(),this.getVarietyWishList()},getMoreList:function(){0===this.data.index&&this.data.movieHasMore&&this.getMovieWishList(!1,!1),1===this.data.index&&this.data.teleplayHasMore&&this.getTeleplayWishList(!1,!1),2===this.data.index&&this.data.varietyHasMore&&this.getVarietyWishList(!1,!1)},getMovieWishList:function(e){var a=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.movieRequesting||(this.setData({movieRequesting:!0}),!e&&this.loading(s),i.getArtifactsList(t.ARTIFACTS_TYPE.MOVIE_TYPE,t.ACTION_TYPE.WISH_TYPE,this.data.movieLimit,this.data.movieOffset).then((function(t){var s=t.paging,o=t.itemList;o=i.artifactsList(o);var n=e?[]:a.data.movies||[];a.setData({movies:n.concat(o),movieTotal:s.total,movieHasMore:s.hasMore,movieOffset:a.data.movieOffset+a.data.movieLimit,movieRequesting:!1}),a.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){a.setData({movieRequesting:!1}),a.data.movies&&a.handleError(t),t&&"networkError"===t.errType&&a.setData({exception:{type:2}})})))},getTeleplayWishList:function(e){var a=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.teleplayRequesting||(this.setData({teleplayRequesting:!0}),!e&&this.loading(s),i.getArtifactsList(t.ARTIFACTS_TYPE.TELEPLAY_TYPE,t.ACTION_TYPE.WISH_TYPE,this.data.teleplayLimit,this.data.teleplayOffset).then((function(t){var s=t.paging,o=t.itemList;o=i.artifactsList(o);var n=e?[]:a.data.teleplays||[];a.setData({teleplays:n.concat(o),teleplayTotal:s.total,teleplayHasMore:s.hasMore,teleplayOffset:a.data.teleplayOffset+a.data.teleplayLimit,teleplayRequesting:!1}),a.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){a.setData({teleplayRequesting:!1}),a.data.teleplays&&a.handleError(t),t&&"networkError"===t.errType&&a.setData({exception:{type:2}})})))},getVarietyWishList:function(e){var a=this,s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.data.varietyRequesting||(this.setData({varietyRequesting:!0}),!e&&this.loading(s),i.getArtifactsList(t.ARTIFACTS_TYPE.VARIETY_TYPE,t.ACTION_TYPE.WISH_TYPE,this.data.varietyLimit,this.data.varietyOffset).then((function(t){var s=t.paging,o=t.itemList;o=i.artifactsList(o);var n=e?[]:a.data.varietys||[];a.setData({varietys:n.concat(o),varietyTotal:s.total,varietyHasMore:s.hasMore,varietyOffset:a.data.varietyOffset+a.data.varietyLimit,varietyRequesting:!1}),a.loading(!1),wx.stopPullDownRefresh()})).catch((function(t){a.setData({varietyRequesting:!1}),a.data.varietys&&a.handleError(t),t&&"networkError"===t.errType&&a.setData({exception:{type:2}})})))},onReachBottom:function(){this.getMoreList()},onPullDownRefresh:function(){this.setData({movieOffset:0,teleplayOffset:0,varietyOffset:0}),0===this.data.index&&this.getMovieWishList(!0),1===this.data.index&&this.getTeleplayWishList(!0),2===this.data.index&&this.getVarietyWishList(!0)},selectTabEvent:function(t){var e=t.detail,i=e.item,s=e.index;this.listDelete=new a({page:this}),this.setData({index:s}),3===s&&wx.redirectTo({url:i.url})},deleteWishArtifactList:function(e,a){var s=this,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];i.deleteArtifactsList(e,t.ACTION_TYPE.WISH_TYPE,a,o).then((function(t){t.success?(s.toast("已删除"),s.onPullDownRefresh(),s.deleteInitData()):(s.loading(!1),s.toast("啊哦，系统出错了，请重新再试"))})).catch((function(t){s.loading(!1),s.toast("啊哦，系统出错了，请重新再试"),s.reportError(t)}))},startDelete:function(e){0===this.data.index&&this.deleteWishArtifactList(t.ARTIFACTS_TYPE.MOVIE_TYPE,e),1===this.data.index&&this.deleteWishArtifactList(t.ARTIFACTS_TYPE.TELEPLAY_TYPE,e),2===this.data.index&&this.deleteWishArtifactList(t.ARTIFACTS_TYPE.VARIETY_TYPE,e)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/wish.js'});require("pages/moviesub/wish.js");