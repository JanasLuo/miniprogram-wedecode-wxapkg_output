var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['MyPictur/pages/MyPhotography/MyPhotography.json'] = {"navigationBarTitleText":"我的摄影作品","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/binding/binding.json'] = {"navigationBarTitleText":"我的选手绑定","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/eventAuthorization/eventAuthorization.json'] = {"navigationBarTitleText":"我的赛事授权","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/index/index.json'] = {"usingComponents":{}};
		__wxAppCode__['MyPictur/pages/myEvent/myEvent.json'] = {"navigationBarTitleText":"我的赛事","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/ordered/ordered.json'] = {"navigationBarTitleText":"我的预约","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/photographyWorks/photographyWorks.json'] = {"navigationBarTitleText":"摄影作品","usingComponents":{}};
		__wxAppCode__['MyPictur/pages/photography_cart/photography_cart.json'] = {"navigationBarTitleText":"购物车","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['MyPictur/chunk_0',['MyPictur/pages/MyPhotography/MyPhotography',]],['MyPictur/chunk_1',['MyPictur/pages/binding/binding',]],['MyPictur/chunk_2',['MyPictur/pages/eventAuthorization/eventAuthorization',]],['MyPictur/chunk_3',['MyPictur/pages/index/index',]],['MyPictur/chunk_4',['MyPictur/pages/myEvent/myEvent',]],['MyPictur/chunk_5',['MyPictur/pages/ordered/ordered',]],['MyPictur/chunk_6',['MyPictur/pages/photographyWorks/photographyWorks',]],['MyPictur/chunk_7',['MyPictur/pages/photography_cart/photography_cart',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5 || [];
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx5();$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./MyPictur/pages/MyPhotography/MyPhotography.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/MyPhotography/MyPhotography.wxml'] = [$gwx5_XC_0, './MyPictur/pages/MyPhotography/MyPhotography.wxml'];else __wxAppCode__['MyPictur/pages/MyPhotography/MyPhotography.wxml'] = $gwx5_XC_0( './MyPictur/pages/MyPhotography/MyPhotography.wxml' );
	;__wxRoute = "MyPictur/pages/MyPhotography/MyPhotography";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/MyPhotography/MyPhotography.js";define("MyPictur/pages/MyPhotography/MyPhotography.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{matchId:"",albumtags:[],ssprice:"",click:"",list:[],cart_list:[],tagsUser:"",openId:"",carts_list:[],type:"1"},nav:function(t){this.setData({type:t.currentTarget.dataset.type}),"1"===this.data.type?this.getmyShowCase():this.getMyWorks()},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},clicks:function(a){var e=this,s=a.currentTarget.dataset.index;e.setData({click:s}),wx.request({url:t.globalData.url+"xqwl-integral/api/touralbumitem/list",method:"GET",data:{tournamentId:e.data.matchId||e.data.historyid,tagsUser:e.data.click},header:{"content-type":"application/json"},success:function(a){var s=a.data.data.records;s.forEach((function(t){t.checked=!0})),e.setData({list:s}),wx.request({url:t.globalData.url+"xqwl-integral/api/touralbumdownload/list",method:"POST",data:{downloadOpenid:e.data.openId,name:"name",tournamentId:e.data.matchId||e.data.historyid},header:{"content-type":"application/json"},success:function(t){var a=t.data.data,o=[];""!=a&&a.forEach((function(t){var a=t.id;o.push(a)})),s.forEach((function(t){for(var e=0;e<a.length;e++)a[e].id===t.id&&(t.checked=!1)})),e.setData({carts_list:t.data.data,newarr:o,list:s})}})}})},addCart:function(e){var s=this,o=e.currentTarget.dataset.item,n=e.currentTarget.dataset.index,i=this.data.list;a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/save",{downloadOpenid:s.data.openId,name:"name",albumItemId:o.id,tournamentId:s.data.matchId||s.data.historyid},(function(e){200==e.data.code&&(i[n].checked=!1,s.setData({list:i}),a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openId,name:"name",tournamentId:s.data.matchId||s.data.historyid},(function(t){var a=t.data.data;"{}"!=JSON.stringify(a)&&s.setData({carts_list:a})})))})),wx.setStorageSync("titleName",this.data.cart_list)},xiazai:function(t){t.currentTarget.dataset.url.forEach((function(t){wx.getImageInfo({src:t,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})}})}))},getmyShowCase:function(e){var s=this;a.posts(t.globalData.url+"tp-base/api/profile/myShowCase",{openId:s.data.openId},(function(t){t.data.data.forEach((function(t){if(t.url.indexOf(",")>0){var a;a=t.url.split(","),t.url=a}else{var e;e=[t.url],t.url=e}})),s.setData({list:t.data.data})}))},getMyWorks:function(e){var s=this;a.requestGet(t.globalData.url+"tp-base/api/profile/myWorks",{openId:s.data.openId},(function(t){t.data.data.forEach((function(t){if(t.url.indexOf(",")>0){var a;a=t.url.split(","),t.url=a}else{var e;e=[t.url],t.url=e}})),s.setData({list:t.data.data})}))},onShow:function(t){var a=getCurrentPages(),e=(a[a.length-1].options,wx.getStorageSync("openId"));this.setData({openId:e}),"1"===this.data.type?this.getmyShowCase():"2"===this.data.type&&this.getMyWorks()}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/MyPhotography/MyPhotography.js'});require("MyPictur/pages/MyPhotography/MyPhotography.js");$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'del']],[1,'0']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./MyPictur/pages/binding/binding.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var oD=_v()
_(r,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,1,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,0,fE,e,s,gg,oD,'item','index','')
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/binding/binding.wxml'] = [$gwx5_XC_1, './MyPictur/pages/binding/binding.wxml'];else __wxAppCode__['MyPictur/pages/binding/binding.wxml'] = $gwx5_XC_1( './MyPictur/pages/binding/binding.wxml' );
	;__wxRoute = "MyPictur/pages/binding/binding";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/binding/binding.js";define("MyPictur/pages/binding/binding.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{list:[],openId:wx.getStorageSync("openId")},unbind:function(a){var n=this,i=a.currentTarget.dataset.id;wx.showModal({title:"解除绑定",content:"是否解除绑定，解除绑定后也将解除该选手的数据绑定。",success:function(a){a.confirm&&e.posts(t.globalData.url+"tp-base/api/profile/updateRemoveBinding",{recordId:i},(function(t){n.getSelectPlayersBinding()}))}})},onLoad:function(t){this.getSelectPlayersBinding()},getSelectPlayersBinding:function(a){var n=this;wx.showLoading({title:"加载中"}),console.log("step1"),e.posts(t.globalData.url+"tp-base/api/profile/selectPlayersBinding",{openId:this.data.openId},(function(t){console.log(" res",t);var e=t.data.data;""!=e||n.setData({noData:"暂无绑定选手"}),wx.hideLoading(),n.setData({lists:t.data.data,list:e})}))},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/binding/binding.js'});require("MyPictur/pages/binding/binding.js");$gwx5_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_2 || [];
function gz$gwx5_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'==='],[[7],[3,'type']],[1,'1']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'applyTime']])
Z([[2,'==='],[[7],[3,'type']],[1,'2']])
Z(z[2])
Z(z[3])
Z([3,'text1'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isApproved']],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isApproved']],[1,'Y']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isApproved']],[1,'N']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'type']],[1,'1']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'type']],[1,'2']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_2=true;
var x=['./MyPictur/pages/eventAuthorization/eventAuthorization.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_2_1()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,1,e,s,gg)){bO.wxVkey=1
var xQ=_v()
_(bO,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_v()
_(hU,cW)
if(_oz(z,4,cT,fS,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return hU
}
xQ.wxXCkey=2
_2z(z,2,oR,e,s,gg,xQ,'item','index','index')
}
var oP=_v()
_(eN,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
var oX=_v()
_(oP,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_n('view')
_rz(z,o4,'class',8,t1,aZ,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,9,t1,aZ,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,10,t1,aZ,gg)){o6.wxVkey=1
}
var f7=_v()
_(o4,f7)
if(_oz(z,11,t1,aZ,gg)){f7.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(e2,o4)
return e2
}
oX.wxXCkey=2
_2z(z,6,lY,e,s,gg,oX,'item','index','index')
}
bO.wxXCkey=1
oP.wxXCkey=1
_(r,eN)
var aL=_v()
_(r,aL)
if(_oz(z,12,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,13,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/eventAuthorization/eventAuthorization.wxml'] = [$gwx5_XC_2, './MyPictur/pages/eventAuthorization/eventAuthorization.wxml'];else __wxAppCode__['MyPictur/pages/eventAuthorization/eventAuthorization.wxml'] = $gwx5_XC_2( './MyPictur/pages/eventAuthorization/eventAuthorization.wxml' );
	;__wxRoute = "MyPictur/pages/eventAuthorization/eventAuthorization";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/eventAuthorization/eventAuthorization.js";define("MyPictur/pages/eventAuthorization/eventAuthorization.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{type:"1",list:""},cancel:function(a){a.currentTarget.dataset.item.isApproved="";var o=a.currentTarget.dataset.item,i=this,r=wx.getStorageSync("openId");o.handlerOpenid=r,e.post(t.globalData.url+"xqwl-competition/api/permissionlog/submit",o,(function(t){i.onLoad()}))},no:function(a){a.currentTarget.dataset.item.isApproved="N";var o=a.currentTarget.dataset.item,i=this,r=wx.getStorageSync("openId");o.handlerOpenid=r,e.post(t.globalData.url+"xqwl-competition/api/permissionlog/submit",o,(function(t){i.onLoad()}))},yes:function(a){a.currentTarget.dataset.item.isApproved="Y";var o=a.currentTarget.dataset.item,i=this,r=wx.getStorageSync("openId");o.handlerOpenid=r,e.post(t.globalData.url+"xqwl-competition/api/permissionlog/submit",o,(function(t){i.onLoad()}))},nav:function(t){this.setData({type:t.currentTarget.dataset.type}),"1"===this.data.type?this.getselectApplyRecord():"2"===this.data.type&&this.getselectAuthorizationRecords()},onLoad:function(t){"1"===this.data.type?this.getselectApplyRecord():"2"===this.data.type&&this.getselectAuthorizationRecords()},getselectApplyRecord:function(a){var o=this;e.posts(t.globalData.url+"tp-base/api/profile/selectApplyRecord",{openId:this.data.openId},(function(t){t.data.data.forEach((function(t,a){t.tourName=e.replaceSpecialChar(t.tourName)})),o.setData({list:t.data.data})}))},getselectAuthorizationRecords:function(a){var o=this;e.posts(t.globalData.url+"tp-base/api/profile/selectAuthorizationRecords",{openId:this.data.openId},(function(t){t.data.data.forEach((function(t,a){t.tourName=e.replaceSpecialChar(t.tourName)})),o.setData({list:t.data.data})}))},onShow:function(){"1"===this.data.type?this.getselectApplyRecord():"2"===this.data.type&&this.getselectAuthorizationRecords()}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/eventAuthorization/eventAuthorization.js'});require("MyPictur/pages/eventAuthorization/eventAuthorization.js");$gwx5_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_3 || [];
function gz$gwx5_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_3=true;
var x=['./MyPictur/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/index/index.wxml'] = [$gwx5_XC_3, './MyPictur/pages/index/index.wxml'];else __wxAppCode__['MyPictur/pages/index/index.wxml'] = $gwx5_XC_3( './MyPictur/pages/index/index.wxml' );
	;__wxRoute = "MyPictur/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/index/index.js";define("MyPictur/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/index/index.js'});require("MyPictur/pages/index/index.js");$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'news-inner'])
Z([3,'inner-bottom'])
Z([3,'news-type'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'=='],[[7],[3,'type']],[1,2]]],[[2,'=='],[[7],[3,'type']],[1,3]]])
Z(z[6])
Z([3,'tap'])
Z([3,'news-browse'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'favoritescount']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'playerCount']])
Z(z[13])
Z([[2,'==='],[[7],[3,'type']],[1,'2']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./MyPictur/pages/myEvent/myEvent.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var o0=_n('view')
_rz(z,o0,'class',0,e,s,gg)
var oBB=_v()
_(o0,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_n('view')
_rz(z,oHB,'class',3,tEB,aDB,gg)
var oJB=_n('view')
_rz(z,oJB,'class',4,tEB,aDB,gg)
var fKB=_n('view')
_rz(z,fKB,'class',5,tEB,aDB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,6,tEB,aDB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,7,tEB,aDB,gg)){hMB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oJB,fKB)
var oNB=_mz(z,'view',['bindtap',8,'class',1,'data-fIndex',2,'data-favoritesCount',3,'data-id',4],[],tEB,aDB,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,13,tEB,aDB,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,14,tEB,aDB,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(oJB,oNB)
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,15,tEB,aDB,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=2
_2z(z,1,lCB,e,s,gg,oBB,'item','index','index')
var cAB=_v()
_(o0,cAB)
if(_oz(z,16,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
_(r,o0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/myEvent/myEvent.wxml'] = [$gwx5_XC_4, './MyPictur/pages/myEvent/myEvent.wxml'];else __wxAppCode__['MyPictur/pages/myEvent/myEvent.wxml'] = $gwx5_XC_4( './MyPictur/pages/myEvent/myEvent.wxml' );
	;__wxRoute = "MyPictur/pages/myEvent/myEvent";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/myEvent/myEvent.js";define("MyPictur/pages/myEvent/myEvent.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{type:"1",openId:"",list:"",favoritescount:[],noData:""},creatMatchBtnAction:function(t){var a=t.currentTarget.dataset.id;wx.navigateTo({url:"../../../MyMatch/pages/tournament/tournament?from=isNew&tournamentId="+a})},showRace:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.follow,n=t.currentTarget.dataset.bannerurl,o=t.currentTarget.dataset.findex,i=t.currentTarget.dataset.isHis;this.setData({findex:o});var r="../../../pages/notice/notice?id="+a+"&follow="+e+"&bannerUrl="+n+"&findex="+o+"&isHis="+i;console.log(r),wx.navigateTo({url:r})},nav:function(t){this.setData({type:t.currentTarget.dataset.type}),"1"===this.data.type?this.selectJoinTour():"2"===this.data.type?this.selectCreateTour():"3"===this.data.type?this.getSelectBindingTour():"4"===this.data.type&&this.getSelectAttentionTour()},getSelectAttentionTour:function(e){var n=this;wx.showLoading({title:"加载中"}),a.posts(t.globalData.url+"tp-base/api/profile/selectAttentionTour",{openId:this.data.openId},(function(t){var e=t.data.data,o=[],i="";500==t.data.code?wx.showToast({title:"获取数据失败",icon:"none",duration:2e3}):200==t.data.code&&(null!=e&&"{}"!=JSON.stringify(e)&&"[]"!=JSON.stringify(e)?e.forEach((function(t,e){i=a.replaceSpecialChar(t.name),t.name=i,o[e]=1})):n.setData({noData:"暂无关注的比赛"})),wx.hideLoading(),n.setData({list:t.data.data,favoritescount:o})}))},selectCreateTour:function(e){var n=this;wx.showLoading({title:"加载中"}),a.posts(t.globalData.url+"tp-base/api/profile/selectCreateTour",{openId:this.data.openId},(function(t){var e=t.data.data,o=[],i="";200!==t.data.code?wx.showToast({title:"获取数据失败",icon:"none",duration:2e3}):200==t.data.code&&(null!=e&&"{}"!=JSON.stringify(e)&&"[]"!=JSON.stringify(e)?e.forEach((function(t,e){i=a.replaceSpecialChar(t.name),t.name=i,o[e]=t.favoritesCount})):n.setData({noData:"暂无创建的比赛"})),wx.hideLoading(),n.setData({list:t.data.data,favoritescount:o})}))},selectJoinTour:function(e){var n=this;wx.showLoading({title:"加载中"}),a.posts(t.globalData.url+"tp-base/api/profile/selectJoinTour",{openId:this.data.openId},(function(t){var e=t.data.data,o=[],i="";200!==t.data.code?wx.showToast({title:"获取数据失败",icon:"none",duration:2e3}):200==t.data.code&&(null!=e&&"{}"!=JSON.stringify(e)&&"[]"!=JSON.stringify(e)?e.forEach((function(t,e){i=a.replaceSpecialChar(t.name),t.name=i,o[e]=t.favoritesCount})):n.setData({noData:"暂无报名的比赛"})),wx.hideLoading(),n.setData({list:t.data.data,favoritescount:o})}))},tap:function(e){var n=this,o=e.currentTarget.dataset.favoritescount,i=e.currentTarget.dataset.findex,r=e.currentTarget.dataset.id,s=n.data.favoritescount;0===o?(s[i]=1,this.setData({favoritescount:s}),a.post(t.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"Y",openId:this.data.openId,tournamentId:r},(function(t){n.setData({current:1}),n.onShow()}))):(s[i]=0,this.setData({favoritescount:s}),a.post(t.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"N",openId:this.data.openId,tournamentId:r},(function(t){n.setData({current:1}),n.onShow()})))},getSelectBindingTour:function(e){var n=this;wx.showLoading({title:"加载中"}),a.posts(t.globalData.url+"tp-base/api/profile/selectBindingTour",{openId:this.data.openId},(function(t){var e=t.data.data,o=[],i="";500==t.data.code?wx.showToast({title:"获取数据失败",icon:"none",duration:2e3}):200==t.data.code&&(null!=e&&"{}"!=JSON.stringify(e)&&"[]"!=JSON.stringify(e)?e.forEach((function(t,e){i=a.replaceSpecialChar(t.name),t.name=i,o[e]=t.favoritesCount})):n.setData({noData:"暂无绑定的比赛"})),wx.hideLoading(),n.setData({list:t.data.data,favoritescount:o})}))},onLoad:function(t){var a=wx.getStorageSync("openId");this.setData({openId:a}),this.selectJoinTour()},onShow:function(){"1"===this.data.type?this.selectJoinTour():"2"===this.data.type?this.selectCreateTour():"3"===this.data.type?this.getSelectBindingTour():"4"===this.data.type&&this.getSelectAttentionTour()},deleteDialog:function(e){var n=this,o="";if("1"==n.data.type)o="确认从报名的比赛列表中移除该比赛吗？";else if("2"==n.data.type)o="请打开比赛后点<赛事管理>，在<赛事信息修改>页面删除。";else if("3"==n.data.type)o="确认从绑定的比赛列表中移除该比赛吗？";else{if("4"!=n.data.type)return;o="确认取消关注吗？"}var i=e.currentTarget.dataset.id;wx.showModal({content:o,success:function(e){if(e.confirm){if("2"==n.data.type)return;a.posts(t.globalData.url+"tp-base/api/profile/userDelMyEvent",{tournamentId:i,type:n.data.type},(function(t){n.onShow()}))}}})}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/myEvent/myEvent.js'});require("MyPictur/pages/myEvent/myEvent.js");$gwx5_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_5 || [];
function gz$gwx5_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'list']])
Z([[2,'!'],[[7],[3,'noData']]])
Z([3,'enrollment'])
Z([3,'enrollment-top'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'PAID']],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'FREE']]])
Z([[6],[[7],[3,'item']],[3,'payTime']])
Z([3,'bottom-right'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'UNPAY']],[[2,'==='],[[6],[[7],[3,'item']],[3,'appointmentStatus']],[1,'SUCCESS']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'PAID']],[[2,'==='],[[6],[[7],[3,'item']],[3,'appointmentStatus']],[1,'SUCCESS']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'PAID']],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'CANCEL']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'REFUND']],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'CANCEL']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'modifyAfterApproved']],[1,'Y']],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'modifyAfterApproved']],[1,'N']],[[2,'!'],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'APPROVED']]]],[[2,'!'],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'CANCEL']]]],[[2,'!'],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'REFUND']]]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'FREE']],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyStatus']],[1,'APPROVED']]])
Z([[2,'!'],[[7],[3,'list']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_5=true;
var x=['./MyPictur/pages/ordered/ordered.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_5_1()
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,2,xWB,oVB,gg)){cZB.wxVkey=1
var h1B=_n('view')
_rz(z,h1B,'class',3,xWB,oVB,gg)
var o2B=_n('view')
_rz(z,o2B,'class',4,xWB,oVB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,5,xWB,oVB,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(o2B,o4B)
if(_oz(z,6,xWB,oVB,gg)){o4B.wxVkey=1
}
c3B.wxXCkey=1
o4B.wxXCkey=1
_(h1B,o2B)
var l5B=_n('view')
_rz(z,l5B,'class',7,xWB,oVB,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,8,xWB,oVB,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,9,xWB,oVB,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,10,xWB,oVB,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(l5B,b9B)
if(_oz(z,11,xWB,oVB,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(l5B,o0B)
if(_oz(z,12,xWB,oVB,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(l5B,xAC)
if(_oz(z,13,xWB,oVB,gg)){xAC.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
_(h1B,l5B)
_(cZB,h1B)
}
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,1,bUB,e,s,gg,eTB,'item','index','')
var tSB=_v()
_(aRB,tSB)
if(_oz(z,14,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/ordered/ordered.wxml'] = [$gwx5_XC_5, './MyPictur/pages/ordered/ordered.wxml'];else __wxAppCode__['MyPictur/pages/ordered/ordered.wxml'] = $gwx5_XC_5( './MyPictur/pages/ordered/ordered.wxml' );
	;__wxRoute = "MyPictur/pages/ordered/ordered";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/ordered/ordered.js";define("MyPictur/pages/ordered/ordered.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),e=require("../../../utils/util");Page({data:a({list:"",state:[],openId:"",tournamentId:"",noData:!1,bannerUrl:"",current:1,hasMoreData:!0},"noData",""),onLoad:function(a){var t=wx.getStorageSync("openId");this.setData({openId:t})},zhifu:function(a){e.requestGet(t.globalData.url+"xqwl-integral/api/touralbumappointment/reservationOrderPay",{id:a.currentTarget.dataset.baomindanid},(function(a){400==a.data.code?wx.showModal({title:"提示",content:a.data.msg,showCancel:!1,success:function(a){}}):wx.requestPayment({timeStamp:a.data.data.timeStamp,nonceStr:a.data.data.nonceStr,package:a.data.data.package,signType:"MD5",paySign:a.data.data.paySign,success:function(a){wx.navigateBack({delta:1,success:function(a){wx.showToast({title:"支付成功",icon:"success",duration:2e3})}})}})}))},onShow:function(){this.data.tournamentId&&this.data.tournamentId,this.getList(this.data.openId)},getList:function(){var a=this,n=this;e.requestGet(t.globalData.url+"xqwl-integral/api/touralbumappointment/reservationRecord",{openId:this.data.openId,current:n.data.current,size:10},(function(t){""!=t.data.data&&null!=t.data.data&&"{}"!=JSON.stringify(t.data.data)&&"[]"!=JSON.stringify(t.data.data)?(t.data.data.records.forEach((function(a){if(null!=a.tournamentName&&""!=a.tournamentName){var t=e.replaceSpecialChar(a.tournamentName);a.tournamentName=t}})),function(a,t,n){var r=a.data.list,o=1,i=!0,s="",d=[],u=[];1===a.data.current&&(r=[]);var c=t;if("{}"!=JSON.stringify(n.data.data)&&(n.data.data.current===n.data.data.pages?(i=!1,o=n.data.data.current):n.data.data.current<n.data.data.pages&&(i=!0,o=n.data.data.current+1)),"[]"!=JSON.stringify(c))for(var p=0;p<c.length;p++)for(var l=0;l<r.length;l++)c[p].id===r[l].id&&c.splice(l,1);(r=r.concat(c)).forEach((function(a,t){s=e.replaceSpecialChar(a.name),a.name=s,d[t]=a.favoritesCount,"APPOINTMENT"===a.appointmentStatus&&"UNPAY"===a.payStatus||null===a.appointmentStatus||null===a.payStatus?u.push({state:"预约中",color:"#ffd206"}):"SUCCESS"===a.appointmentStatus&&"PAID"===a.payStatus?u.push({state:"已支付",color:"#2ab08b"}):"SUCCESS"===a.appointmentStatus&&u.push({state:"预约成功",color:"#2ab08b"})})),a.data.hasMoreData=i,a.setData({state:u,current:o,currents:n.data.data.current,list:r,favoritescount:d})}(a,t.data.data.records,t)):n.setData({noData:"当前无预约记录"})}))},onReachBottom:function(){this.data.hasMoreData?(this.data.time,this.getList()):this.setData({hasMoreData:this.data.hasMoreData})}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/ordered/ordered.js'});require("MyPictur/pages/ordered/ordered.js");$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!='],[[7],[3,'albumtags']],[1,'null']])
Z(z[1])
Z([[2,'||'],[[2,'!='],[[7],[3,'list']],[1,'']],[[7],[3,'isLoading']]])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'Photo'])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'P']],[[2,'!='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'Y']]])
Z([3,'down'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'C']],[[2,'!'],[[6],[[7],[3,'item']],[3,'checked']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'downloadFlag']],[1,'P']])
Z([3,'cart'])
Z([[7],[3,'total']])
Z([[7],[3,'showBtrue']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./MyPictur/pages/photographyWorks/photographyWorks.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(cDC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_n('view')
_rz(z,oNC,'class',6,tKC,aJC,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,7,tKC,aJC,gg)){xOC.wxVkey=1
var fQC=_n('i')
_rz(z,fQC,'class',8,tKC,aJC,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,9,tKC,aJC,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,10,tKC,aJC,gg)){hSC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
_(xOC,fQC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,11,tKC,aJC,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,4,lIC,e,s,gg,oHC,'item','index','id')
}
else{cGC.wxVkey=2
}
var oTC=_n('view')
_rz(z,oTC,'bindtap',12,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,13,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(cDC,oTC)
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
_(r,cDC)
var fCC=_v()
_(r,fCC)
if(_oz(z,14,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/photographyWorks/photographyWorks.wxml'] = [$gwx5_XC_6, './MyPictur/pages/photographyWorks/photographyWorks.wxml'];else __wxAppCode__['MyPictur/pages/photographyWorks/photographyWorks.wxml'] = $gwx5_XC_6( './MyPictur/pages/photographyWorks/photographyWorks.wxml' );
	;__wxRoute = "MyPictur/pages/photographyWorks/photographyWorks";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/photographyWorks/photographyWorks.js";define("MyPictur/pages/photographyWorks/photographyWorks.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util"),e=function(t,a,e){wx.hideLoading();var s=t.data.list,i=1,o=!0;1==e.data.data.current&&(s=[]);var n=a;"[]"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(o=!1,i=e.data.data.current,t.setData({currents:i})):e.data.data.current<e.data.data.pages&&(o=!0,i=e.data.data.current+1)),(s=s.concat(n)).forEach((function(t){t.checked=!0})),s.forEach((function(t){"C"===t.downloadFlag&&(t.checked=!1)})),t.data.hasMoreData=o,t.setData({current:i,list:s,isLoading:!1})};Page({data:{matchId:"",historyid:"",albumtags:[],ssprice:"",click:"",list:[],cart_list:[],tagsUser:"",openId:"",carts_list:[],hasMoreData:!0,current:1,currents:"",total:"",getPermissions:"",isHis:"",isBack:!1,showBtrue:!1,isLoading:!0},clicks:function(s){var i=this,o=s.currentTarget.dataset.index;this.setData({click:o,currents:""}),a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumitem/TourAlbumItemList",{tournamentId:this.data.matchId||this.data.historyid,tagsUser:this.data.click,size:15,openId:this.data.openId},(function(t){e(i,t.data.data.records,t)}))},addCart:function(e){var s=this,i=e.currentTarget.dataset.item,o=e.currentTarget.dataset.index,n=this.data.list;a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/save",{downloadOpenid:s.data.openId,name:"name",albumItemId:i.id,tournamentId:s.data.matchId||s.data.historyid},(function(t){200==t.data.code?(n[o].checked=!1,s.setData({list:n}),s.getCartList(1)):400==t.data.code&&"已存在"===t.data.msg&&wx.showModal({title:"已购买",confirmColor:"#2AB08B"})})),wx.setStorageSync("titleName",this.data.cart_list)},onLoad:function(a){wx.showLoading({title:"加载中"});var e,s=wx.getStorageSync("openId"),i=a.albumtags.split(","),o=wx.getStorageSync("getPermissions");this.setData({matchId:a.id,historyid:a.historyid,albumtags:i,ssprice:a.ssprice,openId:s,click:i[0],getPermissions:o,isHis:a.isHis}),e=this,wx.login({success:function(a){a.code?wx.request({url:t.globalData.url+"xqwl-competition/api/getOpenId",method:"get",data:{code:a.code},header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.globalData.openid=a.data.openid,e.setData({openId:a.data.openid}),e.getCartList(1),e.getList(e.data.current)}}):console.log("登陆失败")}})},onShow:function(t){var a=getCurrentPages();a[a.length-1];if(this.data.isBack){for(var e=1;e<=this.data.currents;e++)this.getList(e),e==this.data.currents&&this.setData({currents:""});this.getCartList(1)}},cart:function(t){this.setData({isBack:!0,currents:this.data.currents||this.data.current-1})},getList:function(s){var i=this,o=this.data.albumtags[0];this.data.click&&(o=this.data.click),a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumitem/TourAlbumItemList",{tournamentId:this.data.matchId||this.data.historyid,tagsUser:o,current:s,size:15,openId:this.data.openId},(function(t){e(i,t.data.data.records,t)}))},getCartList:function(e){var s=this;a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openId,name:"name",tournamentId:s.data.matchId||s.data.historyid,current:e,size:100},(function(t){s.setData({total:t.data.data.total})}))},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},down:function(t){wx.showLoading?wx.showLoading({title:"正在下载...",mask:!0}):wx.showToast({title:"正在下载...",mask:!0,icon:"loading"}),wx.getImageInfo({src:t.currentTarget.dataset.src,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})},complete:function(t){wx.hideLoading?wx.hideLoading():wx.hideToast()}})},onReachBottom:function(){this.data.hasMoreData?this.getList(this.data.current):this.setData({hasMoreData:this.data.hasMoreData})},shouquan:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]&&(null==a.authSetting["scope.userLocation"]||a.authSetting["scope.userLocation"])||t.setData({showBtrue:!0})}})},bindGetUserInfo:function(t){this.setData({userInfo:t.detail.userInfo}),t.detail.userInfo&&(this.setData({showBtrue:!1}),this.onShow())},onShareAppMessage:function(){return{title:"摄影作品",path:"/MyPictur/pages/photographyWorks/photographyWorks?id="+this.data.matchId+"&isHis="+this.data.isHis+"&albumtags="+this.data.albumtags+"&ssprice="+this.data.ssprice}}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/photographyWorks/photographyWorks.js'});require("MyPictur/pages/photographyWorks/photographyWorks.js");$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list'])
Z([[7],[3,'hasList']])
Z([[2,'!'],[[7],[3,'hasList']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./MyPictur/pages/photography_cart/photography_cart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,1,e,s,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,2,e,s,gg)){tYC.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/photography_cart/photography_cart.wxml'] = [$gwx5_XC_7, './MyPictur/pages/photography_cart/photography_cart.wxml'];else __wxAppCode__['MyPictur/pages/photography_cart/photography_cart.wxml'] = $gwx5_XC_7( './MyPictur/pages/photography_cart/photography_cart.wxml' );
	;__wxRoute = "MyPictur/pages/photography_cart/photography_cart";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/photography_cart/photography_cart.js";define("MyPictur/pages/photography_cart/photography_cart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),e=require("../../../utils/util");Page({data:{selectilall:!1,matchId:"",sum:0,ssprice:"",list:[],newarr:[],openid:"",lists:[],listarr:[],listid:[],click:!0,current:1,hasList:!0,totalPrice:0,selectAllStatus:!1,hasMoreData:!0,isHis:""},select:function(t){var a=this,e=t.currentTarget.dataset.index,s=this.data.list,i=[],n=[],r=s[e].checked;s[e].checked=!r,s.forEach((function(t){t.checked?(i.push(t.viewUrl),n.push(t.id),a.setData({selectAllStatus:!0})):a.setData({selectAllStatus:!1})})),this.setData({list:s,listarr:i,listid:n}),this.getTotalPrice()},selectall:function(t){var a=this.data.list,e=[],s=[],i=this.data.selectAllStatus;i=!i;for(var n=0;n<a.length;n++)a[n].checked=i;a.forEach((function(t){t.checked&&(s.push(t.viewUrl),e.push(t.id))})),this.setData({selectAllStatus:i,list:a,listarr:s,listid:e}),this.getTotalPrice()},delete:function(t){var s=this,i=t.currentTarget.dataset.index,n=t.currentTarget.dataset.id,r=this.data.list;e.requestGet(a.globalData.url+"xqwl-integral/api/touralbumdownload/remove",{ids:n},(function(t){r.splice(i,1),s.setData({list:r}),r.length?s.setData({hasList:!0}):s.setData({hasList:!1}),s.getTotalPrice()}))},getTotalPrice:function(){for(var t=this.data.list,a=0,e=0;e<t.length;e++)t[e].checked&&(a+=this.data.ssprice-1+1);this.setData({list:t,totalPrice:parseInt(a)})},onLoad:function(t){var a=getCurrentPages(),e=(t=a[a.length-1].options,wx.getStorageSync("openId"));this.setData({matchId:t.matchId,ssprice:t.ssprice,openid:e,isHis:t.isHis})},generateOrder:function(){var s=this.data.list,i={};"Y"===this.data.isHis&&(i={isHis:"Y"}),e.post(a.globalData.url+"xqwl-integral/api/touralbumdownload/buy",t({openId:this.data.openid,ids:this.data.listid,downloadOpenid:this.data.openid,tournamentId:this.data.matchId,tourAlbumOrder:{fee:parseInt(this.data.totalPrice),name:"订单名",openId:this.data.openid,tournamentId:this.data.matchId}},i),(function(t){var a=t.data.data,e={timeStamp:a.timeStamp+"",package:a.package+"",paySign:a.paySign+"",signType:"MD5",nonceStr:a.nonceStr+""};wx.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(t){s.forEach((function(t){t.checked&&wx.getImageInfo({src:t.downloadUrl,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.navigateBack({delta:1}),wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})}})})),wx.showToast({title:"支付成功",icon:"success",duration:2e3})}})}))},pay:function(t){var a=this;wx.showLoading({title:"加载中...",mask:!0}),setTimeout((function(){wx.hideLoading()}),2e3);this.data.list;var e=this.data.click,s=this.data.listarr;e&&(this.setData({click:!1}),setTimeout((function(){a.setData({click:!0})}),3e3),0===s.length?wx.showToast({title:"请勾选要购买的图片",icon:"none",duration:2e3}):this.generateOrder(),this.onShow())},onShow:function(){this.getList(this.data.current)},getList:function(t){var s=this;e.requestGet(a.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openid,name:"name",tournamentId:s.data.matchId,current:t,size:10},(function(t){!function(t,a,e){var s=t.data.list,i=1,n=!0;1==t.data.current&&(s=[]);var r=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(n=!1,i=e.data.data.current):e.data.data.current<e.data.data.pages&&(n=!0,i=e.data.data.current+1)),s=s.concat(r),t.data.hasMoreData=n,t.setData({current:i,list:s,total:e.data.data.total})}(s,t.data.data.records,t),0!=s.data.total?s.data.hasList=!0:s.data.hasList=!1}))},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},onReachBottom:function(){this.data.hasMoreData?this.getList(this.data.current):this.setData({hasMoreData:this.data.hasMoreData})}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/photography_cart/photography_cart.js'});require("MyPictur/pages/photography_cart/photography_cart.js");