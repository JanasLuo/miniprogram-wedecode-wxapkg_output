var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['tool-package/components/app-navbar/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/brand-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/finance-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/finance-popup/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/finance-qa/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/finance-steps/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/movecar-add/index.json'] = {"component":true,"usingComponents":{"movecar-tips":"/tool-package/components/movecar-tips/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/movecar-edit/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/movecar-other/index.json'] = {"component":true,"usingComponents":{"movecar-tips":"/tool-package/components/movecar-tips/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/movecar-tips/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/oil-ticket/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/popup/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/components/top-check-bar/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/appointment/index.json'] = {"navigationBarTitleText":"免费试驾","usingComponents":{"safe-icon":"/component/app-inquiry-safe-icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/author-following/follow-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/author-following/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"Ta的关注","usingComponents":{"page-loading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","follow-card":"./follow-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/author-iplocation/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/collage-legal-right/index.json'] = {"usingComponents":{"auto-switch":"/component/auto-switch/index","safe-icon":"./safe-icon/index","inquiry-result":"./inquiry-result/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/collage-legal-right/inquiry-result/index.json'] = {"component":true,"usingComponents":{"safe-icon":"../safe-icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/collage-legal-right/safe-icon/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/editor/components/live/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/editor/components/ordinary-author/index.json'] = {"component":true,"usingComponents":{"article-author":"/component/article-author/index","list-empty":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/editor/components/small-video/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/editor/index.json'] = {"usingComponents":{"pageLoading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","ordinary-author":"./components/ordinary-author/index","list-card":"/component/list-card/index","app-tab-list":"/component/app-tab-list/index","live":"./components/live/index","small-video":"./components/small-video/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter-brand/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"品牌","usingComponents":{"page-top":"../../components/top-check-bar/index","pageLoading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter-select/components/filter-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter-select/components/popup/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter-select/index.json'] = {"usingComponents":{"filterItem":"./components/filter-item/index","price-slider":"/component/price-slider/index","page-top":"../../components/top-check-bar/index","popup":"./components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter/components/filter-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter/components/list-series/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter/components/popup-top/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter/components/touch-top/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/filter/index.json'] = {"navigationBarTitleText":"条件选车","usingComponents":{"app-inquiry-popup":"/component/app-inquiry-popup/index","app-nodata":"/component/common/list-nodata/index","check-bar":"../../components/top-check-bar/index","price-slider":"/component/price-slider/index","popup":"./components/popup-top/index","filter-item":"./components/filter-item/index","touch-top":"./components/touch-top/index","list-series":"./components/list-series/index","app-inquiry-home-popup":"/component/app-inquiry-home-popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance-list/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"1成首付","usingComponents":{"list-loading":"/component/common/list-loading/index","list-nodata":"/component/common/list-nodata/index","brand-box":"../../components/brand-box/index","finance-box":"../../components/finance-box/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance/advantage-select/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance/advantage/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","finance-popup":"/tool-package/components/finance-popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","finance-qa":"/tool-package/components/finance-qa/index","finance-steps":"/tool-package/components/finance-steps/index","finance-popup":"/tool-package/components/finance-popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance/loan-limit-result/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"测测我的贷款额度","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/finance/loan-limit/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"测测我的贷款额度","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/coupe-intro/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list01/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/coupe-select/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/oil-intro/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/pay-dialog/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/seckill-intro/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/seckill-step/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/components/select-oil/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../components/popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/detail/index.json'] = {"usingComponents":{"select-oil":"./../components/select-oil/index","coupe-intro":"./../components/coupe-intro/index","oil-intro":"./../components/oil-intro/index","pay-dialog":"./../components/pay-dialog/index","coupe-pop-list":"./../components/coupe-select/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/index.json'] = {"usingComponents":{"list-loading":"/component/common/list-loading/index","poster":"/component/interactive/playbill/index","coupe-pop-list":"./components/coupe-pop-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/paysuccess/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/fuelcharging/seckill/index.json'] = {"usingComponents":{"seckill-step":"./../components/seckill-step/index","seckill-intro":"./../components/seckill-intro/index","coupe-pop-list":"./../components/coupe-pop-list01/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-following/follow-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-following/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"关注","usingComponents":{"page-loading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","follow-card":"./follow-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-hobby/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-inquiry/index.json'] = {"disableScroll":true,"usingComponents":{"app-tab-list":"/component/app-tab-list/index","inquiry-tab":"./inquiry-tab/index","inquiry-list":"./inquiry-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-inquiry/inquiry-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","inquiry-item":"../inquiry-item/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/i-inquiry/inquiry-tab/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/animation-explain/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/animation-join/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/channel-living/index.json'] = {"component":true,"usingComponents":{"live-relation":"../live-relation/index","live-gift":"../live-gift/index","live-operation":"../live-operation/index","comment-box":"../comment-box/index","animation-join":"../animation-join/index","animation-explain":"../animation-explain/index","live-series":"../live-series/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/channel-notice/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/channel-replay/index.json'] = {"component":true,"usingComponents":{"app-navbar":"/tool-package/components/app-navbar/index","live-operation":"../live-operation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/channel/index.json'] = {"component":true,"usingComponents":{"app-navbar":"/tool-package/components/app-navbar/index","channel-notice":"../channel-notice/index","channel-replay":"../channel-replay/index","channel-living":"../channel-living/index","interactive-forward":"/component/interactive/forward/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/comment-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-gift/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-butie/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-car/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-goods/index.json'] = {"component":true,"usingComponents":{"card-car":"./components/card-car/index","card-butie":"./components/card-butie/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-info/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-operation/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-rank-anchor/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-rank-user/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-relation/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/components/live-series/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/live-room/index.json'] = {"disableScroll":true,"navigationBarTextStyle":"white","usingComponents":{"channel":"./components/channel/index","live-goods":"./components/live-goods/index","live-info":"./components/live-info/index","live-rank-user":"./components/live-rank-user/index","live-rank-anchor":"./components/live-rank-anchor/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/movecar-code/index.json'] = {"navigationBarTitleText":"","usingComponents":{"page-nodata":"/component/common/list-nodata/index","movecar-add":"/tool-package/components/movecar-add/index","movecar-edit":"/tool-package/components/movecar-edit/index","movecar-other":"/tool-package/components/movecar-other/index","keyboard":"/component/keyboard/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/mycode/index.json'] = {"usingComponents":{"app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/oilsecure/card-edit/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/oilsecure/card-manage/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/oilsecure/index/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/oilsecure/ticket-manage/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","oil-ticket":"/tool-package/components/oil-ticket/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/order/list.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/video-column/component/authors/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/video-column/component/previous/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['tool-package/pages/video-column/index.json'] = {"usingComponents":{"authors":"./component/authors/index","previous":"./component/previous/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./tool-package/pages/appointment/index.wxml"]=["./tmpl/prompt/prompt.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/author.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../../requests/request")),n=o(require("../../../../service/user.js"));function o(e){return e&&e.__esModule?e:{default:e}}var i={getAuthorInfo:function(e){var a=this;return r(t().mark((function e(){var r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=a.data.identityType,r=parseInt(r),e.t0=r,e.next=0===e.t0?5:1===e.t0?7:2===e.t0?9:10===e.t0?11:13;break;case 5:return a.getOrdinaryUser(),e.abrupt("break",13);case 7:return a.getOriginalEditoAuthor(),e.abrupt("break",13);case 9:return a.getChejiahaoAuthor(),e.abrupt("break",13);case 11:return a.getOriginalVideoAuthor(),e.abrupt("break",13);case 13:case"end":return e.stop()}}),e)})))()},getOrdinaryUser:function(e){var o=this;return r(t().mark((function e(){var r,i,s,c,d,m,l,p,f;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=o.data,i=r.memberId,s=r.authorId,c=n.default.getUser(),e.prev=2,e.next=5,a.default.getOrdinaryAuthor({data:{userid:i,fields:"NickName,HeadImage,fanscount,followcount",session:c?c.session:""}});case 5:0==(d=e.sent).returncode&&(m=d.result,l=1==m.Sex?"男":"女",p=m.AddDate.substring(0,4),f={memberId:i,avatar:"https://i2.autoimg.cn/userscenter".concat(m.HeadImage),name:m.NickName,sex:m.Sex,info:"".concat(l,"/").concat(m.CityName,"/").concat(p,"年加入"),fansCount:m.fanscount,worksCount:m.followcount,fabulousCount:m.helpvalues},o.setData({authorInfo:u(f),memberInfo:{authorId:s,memberId:i,identityType:0,avatar:f.avatar,nickname:f.name,publishIpName:d.provinceName}})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),console.log(e.t0);case 12:case"end":return e.stop()}}),e,null,[[2,9]])})))()},getOriginalEditoAuthor:function(e){var n=this;return r(t().mark((function e(){var r,o,i,s,c,d,m,l,p,f,h,g,v,b,I;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data,o=r.authorId,i=r.memberId,s=r.identityType,c=r.isFromJoint,d=wx.getStorageSync("cachekey.userinfo"),e.prev=2,m={editorId:o},e.next=6,a.default.getOriginalEditoAuthor({data:m});case 6:return l=e.sent,e.next=9,a.default.getOriginalEditoAuthorUserInfo({data:{userid:i,fields:"fanscount"}});case 9:p=e.sent,f={avatar:"",name:"",medal:"https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"},0===l.returncode&&l.result&&(h=l.result,g=h.expertbloginfo,v=h.userinfo,f.name=v.nickname||v.realname,g&&(f.avatar=g.picturesquare,f.name=g.blogname,f.auth=g.title,f.sign=g.signature,f.worksCount=g.totalcount)),0===p.returncode&&p.result&&(f.name||(f.name=p.result.NickName),f.avatar||(f.avatar=p.result.HeadImage.indexOf("https://")?"https://i3.autoimg.cn/userscenter/".concat(p.result.HeadImage):p.result.HeadImage),f.fansCount=p.result.fanscount),f.avatar||(f.avatar="https://x.autoimg.cn/news/miniprogram/touxiang2.png"),b={objectid:-1,author_id:o||0,user_id:d&&d.data?d.data.userid:-1,seriesid:-1,sourceid:1==c?1:2,coop_id:-1,pvid:-1},I=u(f),n.setData({authorInfo:I,memberInfo:{authorId:o,memberId:i,identityType:s,avatar:f.avatar,nickname:f.name,publishIpName:p.result.ProvinceName},jointParams:b}),e.next=22;break;case 19:e.prev=19,e.t0=e.catch(2),console.log(e.t0);case 22:case"end":return e.stop()}}),e,null,[[2,19]])})))()},getChejiahaoAuthor:function(e){var n=this;return r(t().mark((function e(){var r,o,i,s,c,d,m,l,p,f,h;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data,o=r.memberId,i=r.identityType,s=r.isFromJoint,e.prev=1,c={userId:o},e.next=5,a.default.getChejiahaoAuthor({data:c});case 5:0==(d=e.sent).returncode&&(m=d.result,l={avatar:m.avatar,name:m.nickname,auth:m.vdescription,sign:m.introduction,worksCount:m.statistics.articlecount,fansCount:m.statistics.fanscount,userglory:(t=m.userglory,t.filter((function(e){return!!e.gloryicon})))},(p=m.vtype)&&(l.medal="https://s.autoimg.cn/miniprogram/miniProgramNew/news/chejiahao_v".concat(p,".png")),f={objectid:-1,author_id:-1,user_id:d.result.userid||-1,seriesid:-1,sourceid:s,coop_id:-1,pvid:-1},h=u(l),n.setData({authorInfo:h,memberInfo:{memberId:o,identityType:i,avatar:m.avatar,nickname:m.nickname,publishIpName:m.provinceName},jointParams:f})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log(e.t0);case 12:case"end":return e.stop()}var t}),e,null,[[1,9]])})))()},getOriginalVideoAuthor:function(e){var n=this;return r(t().mark((function e(){var r,o,i,s,c,d,m,l,p,f,h,g;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data,o=r.memberId,i=r.identityType,s=r.isFromJoint,c=wx.getStorageSync("cachekey.userinfo"),e.prev=2,d={userId:Number(o)},e.next=6,a.default.getOriginalVideoAuthor({data:d});case 6:return m=e.sent,e.next=9,a.default.getOriginalEditoAuthorUserInfo({data:{userid:o,fields:"fanscount"}});case 9:l=e.sent,0==m.returncode&&(p=m.result,f={avatar:p.avatar,name:p.nickname,auth:"汽车之家精选视频栏目",sign:p.description,worksCount:p.videocount,fansCount:p.fanscount,userglory:p.userglory},h={objectid:-1,author_id:Number(o)||-1,user_id:c&&c.data?c.data.userid:-1,seriesid:-1,sourceid:1==s?1:2,coop_id:-1,pvid:-1},g=u(f),n.setData({authorInfo:g,memberInfo:{memberId:o,identityType:i,avatar:p.avatar,nickname:p.nickname,publishIpName:p.provinceName||l.result.ProvinceName},jointParams:h})),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(2),console.error(e.t0);case 16:case"end":return e.stop()}}),e,null,[[2,13]])})))()}};function u(t){var r=parseInt(t.fansCount)/1e4;r>=1&&(t.fansCount=r.toFixed(1)+"w");var a=parseInt(t.worksCount)/1e4;a>=1&&(t.worksCount=a.toFixed(1)+"w");var n=parseInt(t.fabulousCount)/1e4;return n>=1&&(t.fabulousCount=n.toFixed(1)+"w"),e({},t)}module.exports=i;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/author.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-article.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e};var n={data:{articleList:{pageSize:10,pageId:"",list:[],pageEnd:!1,loading:!1}},onFunction:function(e){this.getArticleInfo()},getArticleInfo:function(){var e=this;return a(t().mark((function a(){var n,s,l,o,u,d,g,p,h,f,m,v,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,s=n.articleList,l=s.pageId,o=s.pageSize,u=s.list,d=s.loading,g=s.pageEnd,p=n.authorId,!d&&!g){t.next=3;break}return t.abrupt("return");case 3:return e.setData({"articleList.loading":!0}),t.prev=4,h={editId:p,pageId:l,count:o,withTopic:1},t.next=8,i.default.getOriginalArticle({data:h});case 8:0==(f=t.sent).returncode&&f.result&&0!=f.result.length?(m=c(f.result),v=m[m.length-1].pageid,b=m.length<o,e.setData({"articleList.pageId":v,"articleList.list":[].concat(r(u),r(m)),"articleList.pageEnd":b})):e.setData({"articleList.list":u,"articleList.pageEnd":!0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(4),console.log(t.t0),e.setData({"articleList.list":u,"articleList.pageEnd":!0});case 16:return t.prev=16,e.setData({"articleList.loading":!1,networkAwait:!1,networkFailed:!1}),t.finish(16);case 19:case"end":return t.stop()}}),a,null,[[4,12,16,19]])})))()},preloadData:function(e){var r=this;return a(t().mark((function e(){var a,n,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data.authorId,e.prev=1,n={editId:a,pageId:"",count:10,withTopic:1},e.next=5,i.default.getOriginalArticle({data:n});case 5:if(0==(c=e.sent).returncode&&0!=c.result.length){e.next=8;break}throw c;case 8:return e.abrupt("return",!1);case 11:return e.prev=11,e.t0=e.catch(1),console.log("文章数据空"),e.abrupt("return","article");case 15:case"end":return e.stop()}}),e,null,[[1,11]])})))()}};function c(e){var t=wx.getStorageSync("cachekey.userinfo");return e.map((function(e){var r,a,i,n,c,l=0==e.images.length?[e.img]:e.images,o={objectid:e.id||-1,author_id:e.editorid||-1,user_id:t&&t.data?t.data.userid:-1,seriesid:e.seriesids||-1,sourceid:-1,coop_id:-1,pvid:-1,coop_if:-1};return{pageid:e.pageid,images:l,title:e.title2?e.title2:e.title,left_ext:e.editorname,right_ext:"".concat(s(e.clickcount),"浏览  ").concat((r=e.publishtime,a=r.replace(/[^0-9]/gi,"").slice(0,10),i=new Date(1e3*a),n=i.getDate(),c=i.getMonth()+1,"".concat(c,"-").concat(n))),jumpUrl:"/detailpackage/pages/original-article/index?objectid=".concat(e.id),jointParams:o}}))}function s(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=n;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-article.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-chedan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../../requests/request")),n=u(require("../../../../service/user.js")),i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=s(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var u=n?Object.getOwnPropertyDescriptor(e,i):null;u&&(u.get||u.set)?Object.defineProperty(a,i,u):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../../../utils/util"));function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(s=function(e){return e?r:t})(e)}function u(e){return e&&e.__esModule?e:{default:e}}var o={data:{chedanList:{list:[],pageSize:10,pageEnd:!1,empty:!1,loading:!1,searchAfter:"",infoType:7}},onFunction:function(e){0==e&&(this.data.chedanList.list=[],this.data.chedanList.searchAfter=""),this.getChejiahaoChedanList()},getChejiahaoChedanList:function(i){var s=this;return r(e().mark((function r(){var i,u,o,l,d,h,p,f,g,m,_,v,b,L,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=s.data,u=i.memberId,o=i.chedanList,l=o.pageSize,d=o.searchAfter,h=o.infoType,p=o.list,f=o.loading,g=o.pageEnd,!f&&!g){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return s.data.chedanList.loading=!0,s.setData({"chedanList.loading":!0}),e.prev=6,m={_appid:"chejiahao",page_size:l,authorId:u,infoType:h,search_after:d},(_=n.default.getUser())&&(m.auth=_.session),e.next=12,a.default.getAuthorChejiahaoList({data:m});case 12:0==(v=e.sent).returncode&&v.result&&v.result.items&&0!=v.result.items.length?(b=c(v.result.items),L=l>b.length,y=b[b.length-1].sortValue.join(","),s.setData({"chedanList.list":[].concat(t(p),t(b)),"chedanList.searchAfter":y,"chedanList.pageEnd":L})):s.setData({"chedanList.list":p,"chedanList.pageEnd":!0}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(6),console.log(e.t0),s.setData({"chedanList.list":p,"chedanList.pageEnd":!0});case 20:return e.prev=20,s.setData({"chedanList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(20);case 23:case"end":return e.stop()}}),r,null,[[6,16,20,23]])})))()},preloadData:function(t){var i=this;return r(e().mark((function t(){var r,s,u,o,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=i.data,s=r.memberId,u=r.chedanList.infoType,e.prev=1,o={_appid:"chejiahao",page_size:10,authorId:s,infoType:u,search_after:""},(c=n.default.getUser())&&(o.userId=c.userid,o.auth=c.session),e.next=7,a.default.getAuthorChejiahaoList({data:o});case 7:if(!(0!=(l=e.sent).returncode||l.result&&l.result.items&&0==l.result.items.length)){e.next=10;break}throw l;case 10:return e.abrupt("return",!1);case 13:return e.prev=13,e.t0=e.catch(1),console.log("车单数据空"),e.abrupt("return","chedan");case 17:case"end":return e.stop()}}),t,null,[[1,13]])})))()}};function c(e){return e.map((function(e){var t=e.publish_time.split(" ")[0].substring(5,10).replace("/","-"),r=(0==e.multi_images.length?[e.img_url]:e.multi_images).map((function(e){return e.replace("/autohomecar__","/200x0_0_autohomecar__")})),a=0!=e.vv;return{images:r,title:e.title,left_ext:e.author_name,right_ext:"".concat(l(e.pv),"浏览 ").concat(t),isvideo:a,videoposter:e.img_url,duration:i.secondToDate(e.duration),sortValue:e.__sort__value__,jumpUrl:"/detailpackage/pages/carshow/carshow?objectid=".concat(e.biz_id)}}))}function l(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=o;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-chedan.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-chejiahao.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../requests/request")),i=o(require("../../../../service/user.js")),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=n(t);if(a&&a.has(e))return a.get(e);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=i?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(r,s,o):r[s]=e[s]}r.default=e,a&&a.set(e,r);return r}(require("../../../../utils/util"));function n(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(n=function(e){return e?a:t})(e)}function o(e){return e&&e.__esModule?e:{default:e}}var l={data:{allList:{list:[],pageSize:10,pageEnd:!1,empty:!1,loading:!1,searchAfter:"",infoType:"1,2,3"},articleList:{list:[],pageSize:10,pageEnd:!1,empty:!1,loading:!1,searchAfter:"",infoType:1},videoList:{list:[],pageSize:10,pageEnd:!1,empty:!1,loading:!1,searchAfter:"",infoType:3}},onFunction:function(e){0==e&&(this.data.allList.list=[],this.data.allList.searchAfter="",this.data.articleList.list=[],this.data.articleList.searchAfter="",this.data.videoList.list=[],this.data.videoList.searchAfter=""),this.matchChejiahaoApi()},matchChejiahaoApi:function(e){switch(this.data.current){case"all":this.getAllChejiahaoList();break;case"article":this.getArticleChejiahaoList();break;case"video":this.getVideoChejiahaoList()}},getAllChejiahaoList:function(s){var n=this;return a(e().mark((function a(){var s,o,l,c,d,h,p,f,g,v,L,m,_,b,x,j;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=n.data,o=s.memberId,l=s.allList,c=l.pageIndex,d=l.pageSize,h=l.searchAfter,p=l.list,f=l.infoType,g=l.loading,v=l.pageEnd,!g&&!v){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return n.setData({"allList.loading":!0}),e.prev=5,L={_appid:"chejiahao",page_size:d,authorId:o,infoType:f,search_after:h},(m=i.default.getUser())&&(L.auth=m.session),e.next=11,r.default.getAuthorChejiahaoList({data:L});case 11:if(0!=(_=e.sent).returncode||!_.result||0==_.result.items.length){e.next=21;break}if(0!=(b=u(_.result.items)).length){e.next=16;break}return e.abrupt("return");case 16:x=d>b.length,j=b[b.length-1].sortValue.join(","),n.setData({"allList.list":[].concat(t(p),t(b)),"allList.searchAfter":j,"allList.pageEnd":x}),e.next=22;break;case 21:n.setData({"allList.list":p,"allList.pageIndex":c,"allList.pageEnd":!0});case 22:e.next=28;break;case 24:e.prev=24,e.t0=e.catch(5),console.log(e.t0),n.setData({"allList.list":p,"allList.pageIndex":c,"allList.pageEnd":!0});case 28:return e.prev=28,n.setData({"allList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(28);case 31:case"end":return e.stop()}}),a,null,[[5,24,28,31]])})))()},getArticleChejiahaoList:function(s){var n=this;return a(e().mark((function a(){var s,o,l,c,d,h,p,f,g,v,L,m,_,b,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=n.data,o=s.memberId,l=s.articleList,l.pageIndex,c=l.pageSize,d=l.searchAfter,h=l.infoType,p=l.list,f=l.loading,g=l.pageEnd,!f&&!g){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return n.setData({"articleList.loading":!0}),e.prev=5,v={_appid:"chejiahao",page_size:c,authorId:o,infoType:h,search_after:d},(L=i.default.getUser())&&(v.auth=L.session),e.next=11,r.default.getAuthorChejiahaoList({data:v});case 11:0==(m=e.sent).returncode&&m.result&&m.result.items&&0!=m.result.items.length?(_=u(m.result.items),b=c>_.length,x=_[_.length-1].sortValue.join(","),n.setData({"articleList.list":[].concat(t(p),t(_)),"articleList.searchAfter":x,"articleList.pageEnd":b})):n.setData({"articleList.list":p,"articleList.pageEnd":!0}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(5),console.log(e.t0),n.setData({"articleList.list":p,"articleList.pageEnd":!0});case 19:return e.prev=19,n.setData({"articleList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(19);case 22:case"end":return e.stop()}}),a,null,[[5,15,19,22]])})))()},getVideoChejiahaoList:function(s){var n=this;return a(e().mark((function a(){var s,o,l,c,d,h,p,f,g,v,L,m,_,b,x,j;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=n.data,o=s.memberId,l=s.videoList,c=l.pageIndex,d=l.pageSize,h=l.searchAfter,p=l.infoType,f=l.list,g=l.loading,v=l.pageEnd,!g&&!v){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return n.setData({"videoList.loading":!0}),e.prev=5,L={_appid:"chejiahao",page_size:d,authorId:o,infoType:p,search_after:h},(m=i.default.getUser())&&(L.auth=m.session),e.next=11,r.default.getAuthorChejiahaoList({data:L});case 11:0==(_=e.sent).returncode&&_.result&&_.result.items&&0!=_.result.items.length?(b=u(_.result.items),x=d>b.length,j=b[b.length-1].sortValue.join(","),n.setData({"videoList.list":[].concat(t(f),t(b)),"videoList.searchAfter":j,"videoList.pageEnd":x})):n.setData({"videoList.list":f,"videoList.pageIndex":c,"videoList.pageEnd":!0,"videoList.empty":!Boolean(f.length)}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(5),console.log(e.t0),n.setData({"videoList.list":f,"videoList.pageIndex":c,"videoList.pageEnd":!0});case 19:return e.prev=19,n.setData({"videoList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(19);case 22:case"end":return e.stop()}}),a,null,[[5,15,19,22]])})))()},preloadArticle:function(t){var s=this;return a(e().mark((function t(){var a,n,o,l,u,c,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.data,n=a.articleList,o=n.infoType,l=n.searchAfter,u=a.memberId,e.prev=1,c={_appid:"chejiahao",page_size:10,authorId:u,infoType:o,search_after:l},(d=i.default.getUser())&&(c.auth=d.session),e.next=7,r.default.getAuthorChejiahaoList({data:c});case 7:if(0==(h=e.sent).returncode&&0!=h.result.items.length){e.next=10;break}throw h;case 10:return e.abrupt("return",!1);case 13:return e.prev=13,e.t0=e.catch(1),console.log("车家号文章空"),e.abrupt("return","article");case 17:case"end":return e.stop()}}),t,null,[[1,13]])})))()},preloadVideo:function(t){var s=this;return a(e().mark((function t(){var a,n,o,l,u,c,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.data,n=a.videoList,o=n.infoType,l=n.searchAfter,u=a.memberId,e.prev=1,c={_appid:"chejiahao",page_size:10,authorId:u,infoType:o,search_after:l},(d=i.default.getUser())&&(c.auth=d.session),e.next=7,r.default.getAuthorChejiahaoList({data:c});case 7:if(0==(h=e.sent).returncode&&0!=h.result.items.length){e.next=10;break}throw h;case 10:return e.abrupt("return",!1);case 13:return e.prev=13,e.t0=e.catch(1),console.log("车家号视频空"),e.abrupt("return","video");case 17:case"end":return e.stop()}}),t,null,[[1,13]])})))()}};function u(e){var t=wx.getStorageSync("cachekey.userinfo");return e.map((function(e){var a=e.publish_time.split(" ")[0].substring(5,10).replace("/","-"),r=(0==e.multi_images.length?[e.img_url]:e.multi_images).map((function(e){return e.replace("/autohomecar__","/200x0_0_autohomecar__")})),i=-1!=e.app_url.indexOf("/detail/video"),n="/detailpackage/pages/chejiahao-video/index";i||(n="/detailpackage/pages/chejiahao-article/index",-1!=e.app_url.indexOf("/detail/short")&&(n="/detailpackage/pages/lighttext/lighttext"));var o,l=[];e.coauthordetails&&(l=JSON.parse(e.coauthordetails).map((function(e){return e.authorid})));return o={objectid:e.biz_id||-1,author_id:e.author_id||-1,user_id:t&&t.data?t.data.userid:-1,seriesid:-1,sourceid:-1,coop_id:l.toString()||-1,pvid:-1,coop_if:e.coauthordetails?2:1},{images:r,title:e.title,left_ext:e.author_name,right_ext:"".concat(c(e.pv),"浏览 ").concat(a),isvideo:i,videoposter:e.img_url.replace("/autohomecar__","/600x0_0_autohomecar__"),duration:s.secondToDate(e.duration),sortValue:e.__sort__value__,jumpUrl:"".concat(n,"?objectid=").concat(e.biz_id),coauthordetails:e.coauthordetails,jointParams:o}}))}function c(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=l;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-chejiahao.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-instructions.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e},s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if("default"!==a&&Object.prototype.hasOwnProperty.call(e,a)){var s=i?Object.getOwnPropertyDescriptor(e,a):null;s&&(s.get||s.set)?Object.defineProperty(n,a,s):n[a]=e[a]}n.default=e,r&&r.set(e,n);return n}(require("../../../../utils/util"));function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}var u={data:{instructionsList:{list:[],empty:!1,pageEnd:!1,loading:!1,pageSize:10,videoType:0,pageId:""}},onFunction:function(e){0==e&&(this.data.instructionsList.list=[],this.data.instructionsList.pageId=""),this.getChejiahaoInstructions()},getChejiahaoInstructions:function(){var e=this;return i(r().mark((function t(){var i,s,o,u,p,l,d,g,f,h,m,v,b,y,I;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.data,s=i.memberId,o=i.instructionsList,u=o.pageIndex,p=o.pageSize,l=o.list,d=o.loading,g=o.pageEnd,f=o.videoType,h=o.pageId,!d&&!g){t.next=4;break}return console.log("正在加载中 或者 已加载完毕"),t.abrupt("return");case 4:return e.setData({"instructionsList.loading":!0}),t.prev=5,m={_appid:"chejiahao",takeCount:p,authorId:s,videoType:f,pageId:h},t.next=9,a.default.getChejiahaoInstructions({data:m});case 9:if(0!=(v=t.sent).returncode||!v.result||!v.result.items||0==v.result.items.length){t.next=17;break}b=c(v.result.items),y=b[b.length-1].pageid,I=p>b.length,e.setData({"instructionsList.list":[].concat(n(l),n(b)),"instructionsList.pageEnd":I,"instructionsList.pageId":y}),t.next=18;break;case 17:throw v;case 18:t.next=24;break;case 20:t.prev=20,t.t0=t.catch(5),console.log(t.t0),e.setData({"instructionsList.list":l,"instructionsList.pageIndex":u,"instructionsList.pageEnd":!0,"instructionsList.empty":!Boolean(l.length)});case 24:return t.prev=24,e.setData({"instructionsList.loading":!1,networkAwait:!1,networkFailed:!1}),t.finish(24);case 27:case"end":return t.stop()}}),t,null,[[5,20,24,27]])})))()},preloadData:function(e){var t=this;return i(r().mark((function e(){var n,i,s,o,u,c,p;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,i=n.memberId,s=n.instructionsList,o=s.videoType,u=s.pageId,e.prev=1,c={_appid:"chejiahao",takeCount:10,authorId:i,videoType:o,pageId:u},e.next=5,a.default.getChejiahaoInstructions({data:c});case 5:if(!(0!=(p=e.sent).returncode||p.result&&p.result.items&&0==p.result.items.length)){e.next=8;break}throw p;case 8:e.next=14;break;case 10:return e.prev=10,e.t0=e.catch(1),console.log("视频说明书数据空"),e.abrupt("return","instructions");case 14:case"end":return e.stop()}}),e,null,[[1,10]])})))()}};function c(e){return e.map((function(e){var r=e.publishtime.substring(5,10),n=e.imgs.map((function(e){return e.replace("/autohomecar__","/200x0_0_autohomecar__")}));return t(t({},e),{},{images:n,title:e.title,left_ext:e.author.nickname,right_ext:"".concat(p(e.videopv),"浏览 ").concat(r),videoposter:e.img_url,duration:s.secondToDate(e.duration),jumpUrl:"/package2/pages/specification/video?seriesid=".concat(e.seriesid,"&seriesname=").concat(e.seriesname)})}))}function p(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=u;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-instructions.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-live.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e},n=(function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=l(t);if(r&&r.has(e))return r.get(e);var i={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var u=a?Object.getOwnPropertyDescriptor(e,n):null;u&&(u.get||u.set)?Object.defineProperty(i,n,u):i[n]=e[n]}i.default=e,r&&r.set(e,i)}(require("../../../../utils/util")),require("../../../../utils/liveSourceidData"));function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(l=function(e){return e?r:t})(e)}var u={data:{liveList:{list:[],pageIndex:1,pageSize:30,pageEnd:!1,empty:!1,loading:!1}},onFunction:function(e){0==e&&(this.data.liveList.list=[],this.data.liveList.searchAfter="",this.data.liveList.pageIndex=1),this.getLiveInfo()},getLiveInfo:function(e){var l=this;return i(t().mark((function e(){var i,u,o,c,v,p,d,f,g,h,b,m;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=l.data,u=i.liveList,o=u.pageSize,c=u.pageIndex,v=u.list,p=u.loading,d=u.pageEnd,f=i.memberId,!p&&!d){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return l.setData({"liveList.loading":!0}),e.prev=5,g={liveLineId:1,liveClientId:0,liveQuesType:0,showType:0,pageIndex:c,pageSize:o,userId:f},e.next=9,a.default.getChejiahaoLive({data:g});case 9:if(!(0!=(h=e.sent).returncode||h.result.items.length<=0)){e.next=12;break}throw h;case 12:b=s(h.result.items),m=o>b.length,l.setData({"liveList.list":[].concat(r(v),r(b)),"liveList.pageEnd":m,"liveList.pageIndex":m?c:c+1},(function(){(0,n.liveObserver)(n.sourceids.my_guanzhu_live_zhubo,"chejiahao__editor__live--ob")})),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(5),l.setData({"liveList.list":v,"liveList.pageEnd":!0});case 20:return e.prev=20,l.setData({"liveList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(20);case 23:case"end":return e.stop()}}),e,null,[[5,17,20,23]])})))()},preloadData:function(e){var r=this;return i(t().mark((function e(){var i,n,l,u,s,o,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.data,n=i.liveList,l=n.pageSize,u=n.pageIndex,s=i.memberId,e.prev=1,o={liveLineId:1,liveClientId:0,liveQuesType:0,showType:0,pageIndex:u,pageSize:l,userId:s},e.next=5,a.default.getChejiahaoLive({data:o});case 5:if(!(0!=(c=e.sent).returncode||c.result.items.length<=0)){e.next=8;break}throw c;case 8:e.next=14;break;case 10:return e.prev=10,e.t0=e.catch(1),console.log("直播数据为空"),e.abrupt("return","live");case 14:case"end":return e.stop()}}),e,null,[[1,10]])})))()}};function s(e){return e.map((function(e){var t,r,i,a,n,l=(t=e.livecreatetime,r=t.replace(/[^0-9]/gi,"").slice(0,10),i=new Date(1e3*r),a=i.getDate(),n=i.getMonth()+1,"".concat(n,"-").concat(a));return{id:e.liveid,livecover:e.livecover.replace("/autohomecar__","/600x0_0_autohomecar__"),next_left:e.liveanchorname,title:e.livetitle,pvcount:o(e.livelookcount),liveType:e.LivePublishStatus,crateData:l}}))}function o(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=u;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-live.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-small-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e};!function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=s(t);if(i&&i.has(e))return i.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var o=a?Object.getOwnPropertyDescriptor(e,n):null;o&&(o.get||o.set)?Object.defineProperty(r,n,o):r[n]=e[n]}r.default=e,i&&i.set(e,r)}(require("../../../../utils/util"));function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(s=function(e){return e?i:t})(e)}var o={data:{smailVideoList:{list:[],pageIndex:0,pageSize:15,pageEnd:!1,empty:!1,loading:!1}},onFunction:function(e){0==e&&(this.data.smailVideoList.pageIndex=0,this.data.smailVideoList.list=[],this.data.smailVideoList.lastVideoId=0),this.getSmailVideoInfo()},getSmailVideoInfo:function(e){var s=this;return a(t().mark((function e(){var a,o,d,l,p,c,f,m,g,v,h,b,x;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=s.data,o=a.memberId,d=a.smailVideoList,l=d.pageIndex,p=d.pageSize,c=d.list,f=d.loading,m=d.pageEnd,!f&&!m){e.next=4;break}return console.log("正在加载中 或者 已加载完毕"),e.abrupt("return");case 4:return s.setData({"smailVideoList.loading":!0}),e.prev=5,g={data:{_appid:"weixin",imei:"",businessid:5,pageindex:l,pagesize:p,userid:o}},e.next=9,n.default.getChejiahaoSmailVideo(g);case 9:if(!(0!=(v=e.sent).returncode||v.result.videolist.length<=0)){e.next=12;break}throw v;case 12:h=u(v.result.videolist),b=p>h.length,x=[].concat(r(c),r(h)).map((function(e,t,r){return i(i({},e),{},{videoids:r.map((function(e){return e.videoid})).join(",")})})),s.setData({"smailVideoList.list":x,"smailVideoList.pageIndex":b?l:l+1,"smailVideoList.pageEnd":b}),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(5),console.log(e.t0),s.setData({"smailVideoList.list":c,"smailVideoList.pageEnd":!0});case 22:return e.prev=22,s.setData({"smailVideoList.loading":!1,networkAwait:!1,networkFailed:!1}),e.finish(22);case 25:case"end":return e.stop()}}),e,null,[[5,18,22,25]])})))()},preloadData:function(e){var i=this;return a(t().mark((function e(){var r,a,s;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=i.data.memberId,e.prev=1,a={data:{_appid:"weixin",imei:"",businessid:5,pageIndex:0,pagesize:1,userid:r}},e.next=5,n.default.getChejiahaoSmailVideo(a);case 5:if(!(0!=(s=e.sent).returncode||s.result.videolist.length<=0)){e.next=8;break}throw s;case 8:return e.abrupt("return",!1);case 11:return e.prev=11,e.t0=e.catch(1),e.abrupt("return","smallvideo");case 14:case"end":return e.stop()}}),e,null,[[1,11]])})))()}};function u(e){return e.map((function(e){var t=e.seriesIds;if(t){var i=t.split(",");t=i[0]}else t=0;return{memberid:e.author.userid,videoid:e.videoid,videoimg:e.videoimg.replace("/autohomecar__","/400x300_0_autohomecar__"),seriesIds:t,playcount:d(e.playcount)}}))}function d(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=o;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-small-video.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/channel/channel-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../../requests/request"))&&e.__esModule?e:{default:e},n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var a={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var u=i?Object.getOwnPropertyDescriptor(e,n):null;u&&(u.get||u.set)?Object.defineProperty(a,n,u):a[n]=e[n]}a.default=e,r&&r.set(e,a);return a}(require("../../../../utils/util"));function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}var u={data:{videoList:{pageSize:10,pageId:"",list:[],pageEnd:!1,loading:!1}},onFunction:function(e){this.getVideoInfo()},getVideoInfo:function(){var e=this;return a(t().mark((function a(){var n,o,u,c,d,l,p,g,f,v,h,m,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,o=n.videoList,u=o.pageId,c=o.pageSize,d=o.list,l=o.loading,p=o.pageEnd,g=n.memberId,n.authorId,!l&&!p){t.next=3;break}return t.abrupt("return");case 3:return e.setData({"videoList.loading":!0}),t.prev=4,f={authorids:g,pageid:u,count:c},t.next=8,i.default.getOriginalVideo({data:f});case 8:0==(v=t.sent).returncode&&v.result.items&&0!=v.result.items.length?(h=s(v.result.items),m=0,m=h.length>1?h[h.length-2].pageid:h[h.length-1].pageid,b=h.length<c,e.setData({"videoList.pageId":m,"videoList.list":[].concat(r(d),r(h)),"videoList.pageEnd":b})):e.setData({"videoList.list":d,"videoList.pageEnd":!0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(4),console.log(t.t0),e.setData({"videoList.list":d,"videoList.pageEnd":!0});case 16:return t.prev=16,e.setData({"videoList.loading":!1,networkAwait:!1,networkFailed:!1}),t.finish(16);case 19:case"end":return t.stop()}}),a,null,[[4,12,16,19]])})))()},preloadData:function(e){var r=this;return a(t().mark((function e(){var a,n,o;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data.memberId,e.prev=1,n={authorids:a,pageid:"",count:10},e.next=5,i.default.getOriginalVideo({data:n});case 5:if(0==(o=e.sent).returncode&&0!=o.result.items.length){e.next=8;break}throw o;case 8:return e.abrupt("return",!1);case 11:return e.prev=11,e.t0=e.catch(1),console.log("视频数据空"),e.abrupt("return","video");case 15:case"end":return e.stop()}}),e,null,[[1,11]])})))()}};function s(e){var t=wx.getStorageSync("cachekey.userinfo");return e.map((function(e,r){var a,i,o,u,s,d={objectid:e.id||-1,author_id:e.author.userid||-1,user_id:t&&t.data?t.data.userid:-1,seriesid:-1,sourceid:-1,coop_id:-1,pvid:-1,coop_if:-1};return{pageid:e.pageid,title:e.shorttitle,left_ext:"".concat(e.author.nickname),right_ext:"".concat(c(e.playcount),"浏览 ").concat((a=e.publishtime,i=a.replace(/[^0-9]/gi,"").slice(0,10),o=new Date(1e3*i),u=o.getDate(),s=o.getMonth()+1,"".concat(s,"-").concat(u))),isvideo:!0,videoposter:e.mcoverimg.replace("/240x135_0_autohomecar__","/600x0_0_autohomecar__"),duration:n.secondToDate(e.duration),jumpUrl:"/detailpackage/pages/original-video/index?objectid=".concat(e.id),jointParams:d}}))}function c(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}module.exports=u;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/channel/channel-video.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/editor/date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=[{key:"all",value:"全部",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"article",value:"文章",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"video",value:"视频",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"chedan",value:"车单",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"instructions",value:"视频说明书",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"smallvideo",value:"小视频",show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"live",value:"在线直播",show:!0,pvName:"",pvEvent:"",clickEvent:""}].filter((function(e){return e.show})),n=function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],v=(t.length>0?t:e).map((function(e){return e.key})),o=v.indexOf(n);return-1==o?0:o};module.exports={getIndexByKey:n,editorTabList:e,getKeyByCurrent:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],v=(t.length>0?t:e).map((function(e){return e.key})),o=v.indexOf(n);return-1==o?v[0]:v[o]},handleTab:function(t,v){return e.forEach((function(e){e.show=!0})),2!=t?(e[n("all")].show=!1,e[n("live")].show=!1,e[n("instructions")].show=!1,e[n("smallvideo")].show=!1,e[n("chedan")].show=!1):v&&(e[n(v)].show=!1),e.filter((function(e){return e.show}))||e}};
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/editor/date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/filter-select/modules/brand.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={clearBarendItem:function(e){var t=this,a=this.data,s=a.selectedFilter,n=a.selectedBrand,i=s.splice(e,1);n.map((function(e,t){i[0]==e&&n.splice(t,1)})),this.setData({selectedFilter:s,selectedBrand:n},(function(){t.getSeriesData()}))},clearAllBarend:function(e){this.setData({selectedBrand:[]})},handleSelectdBrand:function(e){var t,a=this,s=this.data,n=s.selectedBrand,i=s.selectedFilter,l=[];i=i.filter((function(e){return"brand"!==e.type})),n.map((function(e){l.push(e)})),(t=i).push.apply(t,l),this.setData({selectedFilter:i},(function(){a.getSeriesData()}))}};
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/filter-select/modules/brand.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/fuelcharging/utils/gcj02Towgs84.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../@babel/runtime/helpers/createClass"),s=function(){function s(){t(this,s)}return i(s,null,[{key:"wgs84togcj02",value:function(t,i){var s=this.transformlat(t-105,i-35),a=this.transformlng(t-105,i-35),h=i/180*this.pi,e=Math.sin(h);e=1-this.ee*e*e;var r=Math.sqrt(e);return s=180*s/(this.a*(1-this.ee)/(e*r)*this.pi),[t+(a=180*a/(this.a/r*Math.cos(h)*this.pi)),i+s]}},{key:"gcj02towgs84",value:function(t,i){var s=this.transformlat(t-105,i-35),a=this.transformlng(t-105,i-35),h=i/180*this.pi,e=Math.sin(h);e=1-this.ee*e*e;var r=Math.sqrt(e);return s=180*s/(this.a*(1-this.ee)/(e*r)*this.pi),[2*t-(t+(a=180*a/(this.a/r*Math.cos(h)*this.pi))),2*i-(i+s)]}},{key:"transformlat",value:function(t,i){var s=2*t-100+3*i+.2*i*i+.1*t*i+.2*Math.sqrt(Math.abs(t));return s+=2*(20*Math.sin(6*t*this.pi)+20*Math.sin(2*t*this.pi))/3,s+=2*(20*Math.sin(i*this.pi)+40*Math.sin(i/3*this.pi))/3,s+=2*(160*Math.sin(i/12*this.pi)+320*Math.sin(i*this.pi/30))/3}},{key:"transformlng",value:function(t,i){var s=300+t+2*i+.1*t*t+.1*t*i+.1*Math.sqrt(Math.abs(t));return s+=2*(20*Math.sin(6*t*this.pi)+20*Math.sin(2*t*this.pi))/3,s+=2*(20*Math.sin(t*this.pi)+40*Math.sin(t/3*this.pi))/3,s+=2*(150*Math.sin(t/12*this.pi)+300*Math.sin(t/30*this.pi))/3}}]),s}();s.x_pi=52.35987755982988,s.pi=3.141592653589793,s.a=6378245,s.ee=.006693421622965943;exports.default=s;
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/fuelcharging/utils/gcj02Towgs84.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/live-room/components/common-animation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={};module.exports={relatedShow:function(e){if(e){var n=wx.createAnimation({duration:400,timingFunction:"ease"});t=n;var i=setTimeout((function(){clearTimeout(i),i=null}),100);return t.translateY(0).step(),t.export()}return n=wx.createAnimation({duration:400,timingFunction:"ease"}),t=n,i=setTimeout((function(){clearTimeout(i),i=null}),220),t.translateY(300).step(),t.export()}};
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/live-room/components/common-animation.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/pages/live-room/components/common-behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../../../utils/debounce.js")),a=n(require("../../../../service/user")),o=require("../../../../service/follow.js");function n(e){return e&&e.__esModule?e:{default:e}}module.exports=Behavior({data:{followed:!1,followLoad:!0},attached:function(){this.data.blockName&&"channel"===this.data.blockName||this.getFolloeStatus()},methods:{followClick:(0,r.default)((function(){var e=this.data.itemdata,t=e.roomId,r=e.roomStatus,o=e.liveAlbumId,n=e.memberInfo.authorId,u=a.default.getUser();getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_report_focus_click",{userid:u?u.userid:0,roomId:t,roomStatus:r,authorId:n,liveAlbumId:o}),!u||u&&!u.userid?a.default.appLogin({statArgv:{source:0}}):this.handleFollowClick()}),300),handleFollowClick:function(){var r=this;return t(e().mark((function t(){var a,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data.itemdata.memberInfo.memberId,e.next=3,(0,o.followAction)(1,a,0);case 3:n=e.sent,r.setData({followed:n});case 5:case"end":return e.stop()}}),t)})))()},getFolloeStatus:function(){var r=this;return t(e().mark((function t(){var a,n,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data.itemdata){e.next=3;break}return e.abrupt("return");case 3:if(n=a.followLoad,u=a.memberInfo,!n){e.next=6;break}return e.abrupt("return");case 6:if(u){e.next=8;break}return e.abrupt("return");case 8:return e.next=10,(0,o.followQueryStatus)(u.memberId);case 10:l=e.sent,r.setData({followed:l,followLoad:!0});case 12:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:false,currentFile:'tool-package/pages/live-room/components/common-behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/utils/conditionData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.filterDefaultHeadList=exports.filterCheckList=void 0,require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/toConsumableArray"),i=[{name:"基本信息",list:[{name:"品牌",engName:"brandid",list:[]},{name:"价格",engName:"price",list:[{serviceindex:"5_8",name:"5-8万",serviceKey:"price",list:[]},{serviceindex:"8_15",name:"8-15万",serviceKey:"price",list:[]},{serviceindex:"15_20",name:"15-20万",serviceKey:"price",list:[]},{serviceindex:"20_30",name:"20-30万",serviceKey:"price",list:[]},{serviceindex:"30_50",name:"30-50万",serviceKey:"price",list:[]},{serviceindex:"50_80000000",name:"50万以上",serviceKey:"price",list:[]},{serviceindex:"0_1",name:"自定义",serviceKey:"price",specialid:"customprice",list:[]}]},{name:"级别",engName:"levelid",list:[{serviceindex:"101",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_101.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_101_seleted.png",name:"轿车",serviceKey:"levelid",list:[{name:"全部轿车",serviceindex:"101",serviceKey:"levelid"},{name:"微型车",serviceindex:"1",serviceKey:"levelid"},{name:"小型车",serviceindex:"2",serviceKey:"levelid"},{name:"紧凑型车",serviceindex:"3",serviceKey:"levelid"},{name:"中型车",serviceindex:"4",serviceKey:"levelid"},{name:"中大型车",serviceindex:"5",serviceKey:"levelid"},{name:"大型车",serviceindex:"6",serviceKey:"levelid"}]},{serviceindex:"9",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_9.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_9_seleted.png",name:"SUV",serviceKey:"levelid",list:[{name:"全部SUV",serviceindex:"9",serviceKey:"levelid"},{name:"小型SUV",serviceindex:"16",serviceKey:"levelid"},{name:"紧凑型SUV",serviceindex:"17",serviceKey:"levelid"},{name:"中型SUV",serviceindex:"18",serviceKey:"levelid"},{name:"中大型SUV",serviceindex:"19",serviceKey:"levelid"},{name:"大型SUV",serviceindex:"20",serviceKey:"levelid"}]},{serviceindex:"8",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_8.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_8_seleted.png",name:"MPV",serviceKey:"levelid",list:[{name:"全部MPV",serviceindex:"8",serviceKey:"levelid"},{name:"紧凑型MPV",serviceindex:"21",serviceKey:"levelid"},{name:"中型MPV",serviceindex:"22",serviceKey:"levelid"},{name:"中大型MPV",serviceindex:"23",serviceKey:"levelid"},{name:"大型MPV",serviceindex:"24",serviceKey:"levelid"}]},{serviceindex:"7",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_7.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_7_seleted.png",name:"跑车",serviceKey:"levelid",list:[]},{serviceindex:"14",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_14.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_14_seleted.png",name:"皮卡",serviceKey:"levelid",list:[]},{serviceindex:"102",imageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_102.png",seletedImageurl:"https://z.autoimg.cn/miniprogram_service/wxapp/filters/level_102_seleted.png",name:"其他",serviceKey:"levelid",list:[{name:"全部其他",serviceindex:"102",serviceKey:"levelid"},{name:"微面",serviceindex:"11",serviceKey:"levelid"},{name:"微卡",serviceindex:"12",serviceKey:"levelid"},{name:"轻客",serviceindex:"13",serviceKey:"levelid"}]}]},{name:"国别",engName:"country",list:[{serviceindex:"1",name:"中国",serviceKey:"country",list:[]},{serviceindex:"201",name:"欧系",serviceKey:"country",list:[{name:"全部欧系",serviceindex:"201",serviceKey:"country"},{name:"德国",serviceindex:"2",serviceKey:"country"},{name:"捷克",serviceindex:"11",serviceKey:"country"},{name:"法国",serviceindex:"6",serviceKey:"country"},{name:"英国",serviceindex:"7",serviceKey:"country"},{name:"瑞典",serviceindex:"9",serviceKey:"country"},{name:"意大利",serviceindex:"8",serviceKey:"country"}]},{serviceindex:"3",name:"日系",serviceKey:"country",list:[]},{serviceindex:"5",name:"韩系",serviceKey:"country",list:[]},{serviceindex:"4",name:"美系",serviceKey:"country",list:[]}]},{name:"生产厂商",engName:"place",list:[{serviceindex:"1",name:"自主",serviceKey:"place",list:[]},{serviceindex:"2",name:"合资",serviceKey:"place",list:[]},{serviceindex:"3",name:"进口",serviceKey:"place",list:[]},{serviceindex:"4",name:"独资",serviceKey:"place",list:[]}]}]},{name:"动力参数",list:[{name:"变速箱类型",engName:"gearbox",list:[{serviceindex:"1",name:"手动",serviceKey:"gearbox",list:[]},{serviceindex:"101",name:"自动",serviceKey:"gearbox",list:[{name:"全部自动",serviceindex:"101",serviceKey:"gearbox"},{name:"手自一体(AT)",serviceindex:"2",serviceKey:"gearbox"},{name:"无级变速",serviceindex:"3",serviceKey:"gearbox"},{name:"湿式双离合",serviceindex:"4",serviceKey:"gearbox"},{name:"干式双离合",serviceindex:"11",serviceKey:"gearbox"},{name:"自动变速箱(AT)",serviceindex:"5",serviceKey:"gearbox"},{name:"电子无级变速",serviceindex:"6",serviceKey:"gearbox"},{name:"机械式自动",serviceindex:"7",serviceKey:"gearbox"},{name:"固定齿比",serviceindex:"8",serviceKey:"gearbox"},{name:"ISR变速",serviceindex:"9",serviceKey:"gearbox"},{name:"序列变速",serviceindex:"10",serviceKey:"gearbox"}]}]},{name:"能源",engName:"fueltypedetail",list:[{serviceindex:"1",name:"汽油",serviceKey:"fueltypedetail",list:[]},{serviceindex:"2",name:"柴油",serviceKey:"fueltypedetail",list:[]},{serviceindex:"3",name:"油电混合",serviceKey:"fueltypedetail",list:[]},{serviceindex:"11",name:"天然气",serviceKey:"fueltypedetail",list:[]},{serviceindex:"12",name:"汽油电驱",serviceKey:"fueltypedetail",list:[]},{serviceindex:"15",name:"甲醇",serviceKey:"fueltypedetail",list:[]},{serviceindex:"101",name:"新能源",serviceKey:"fueltypedetail",list:[{name:"全部新能源",serviceindex:"101",serviceKey:"fueltypedetail"},{name:"纯电动",serviceindex:"4",serviceKey:"fueltypedetail"},{name:"插电式混合动力",serviceindex:"5",serviceKey:"fueltypedetail"},{name:"增程式",serviceindex:"6",serviceKey:"fueltypedetail"},{name:"氢能源",serviceindex:"7",serviceKey:"fueltypedetail"}]},{serviceindex:"801",name:"轻混系统",serviceKey:"fueltypedetail",list:[{name:"全部轻混系统",serviceindex:"801",serviceKey:"fueltypedetail"},{name:"汽油+48V轻混系统",serviceindex:"8",serviceKey:"fueltypedetail"},{name:"汽油+24V轻混系统",serviceindex:"9",serviceKey:"fueltypedetail"},{name:"汽油+90V轻混系统",serviceindex:"10",serviceKey:"fueltypedetail"}]}]},{name:"纯电续航里程",engName:"endurancemileage",list:[{serviceindex:"0_100",name:"100km以内",serviceKey:"endurancemileage",list:[]},{serviceindex:"100_200",name:"100-200km",serviceKey:"endurancemileage",list:[]},{serviceindex:"200_300",name:"200-300km",serviceKey:"endurancemileage",list:[]},{serviceindex:"300_400",name:"300-400km",serviceKey:"endurancemileage",list:[]},{serviceindex:"400_500",name:"400-500km",serviceKey:"endurancemileage",list:[]},{serviceindex:"500_600",name:"500-600km",serviceKey:"endurancemileage",list:[]},{serviceindex:"600_10000",name:"600km以上",serviceKey:"endurancemileage",list:[]}]},{name:"电池类型",engName:"batterytype",list:[{serviceindex:"1",name:"三元锂电",serviceKey:"batterytype",list:[]},{serviceindex:"2",name:"锂离子",serviceKey:"batterytype",list:[]},{serviceindex:"3",name:"磷酸铁锂",serviceKey:"batterytype",list:[]},{serviceindex:"4",name:"镍氢",serviceKey:"batterytype",list:[]}]},{name:"排量",engName:"deliverycapacity",list:[{serviceindex:"0_1",name:"1.0及以下",serviceKey:"deliverycapacity",list:[]},{serviceindex:"1.1_1.6",name:"1.1-1.6L",serviceKey:"deliverycapacity",list:[]},{serviceindex:"1.7_2.0",name:"1.7-2.0L",serviceKey:"deliverycapacity",list:[]},{serviceindex:"2.1_2.5",name:"2.1-2.5L",serviceKey:"deliverycapacity",list:[]},{serviceindex:"2.6_3.0",name:"2.6-3.0L",serviceKey:"deliverycapacity",list:[]},{serviceindex:"3.1_4.0",name:"3.1-4.0L",serviceKey:"deliverycapacity",list:[]},{serviceindex:"4.0_0",name:"4.0L以上",serviceKey:"deliverycapacity",list:[]}]},{name:"马力",engName:"horsepower",list:[{serviceindex:"0_100",name:"100及以下",serviceKey:"horsepower",list:[]},{serviceindex:"101_150",name:"101-150",serviceKey:"horsepower",list:[]},{serviceindex:"151_200",name:"151-200",serviceKey:"horsepower",list:[]},{serviceindex:"201_250",name:"201-250",serviceKey:"horsepower",list:[]},{serviceindex:"251_300",name:"251-300",serviceKey:"horsepower",list:[]},{serviceindex:"301_400",name:"301-400",serviceKey:"horsepower",list:[]},{serviceindex:"400_0",name:"400以上",serviceKey:"horsepower",list:[]}]},{name:"百公里加速",engName:"speedup",list:[{serviceindex:"0_4",name:"4秒以内",serviceKey:"speedup",list:[]},{serviceindex:"4_6",name:"4-6秒",serviceKey:"speedup",list:[]},{serviceindex:"6_8",name:"6-8秒",serviceKey:"speedup",list:[]},{serviceindex:"8_10",name:"8-10秒",serviceKey:"speedup",list:[]},{serviceindex:"10_12",name:"10-12秒",serviceKey:"speedup",list:[]},{serviceindex:"12_0",name:"12秒以上",serviceKey:"speedup",list:[]}]},{name:"气缸数",engName:"cylindernum",list:[{serviceindex:"3",name:"3缸",serviceKey:"cylindernum",list:[]},{serviceindex:"4",name:"4缸",serviceKey:"cylindernum",list:[]},{serviceindex:"5",name:"5缸",serviceKey:"cylindernum",list:[]},{serviceindex:"6",name:"6缸",serviceKey:"cylindernum",list:[]},{serviceindex:"8",name:"8缸",serviceKey:"cylindernum",list:[]},{serviceindex:"9",name:"8缸以上",serviceKey:"cylindernum",list:[]}]},{name:"进气方式",engName:"flowmode",list:[{serviceindex:"1",name:"自然吸气",serviceKey:"flowmode",list:[]},{serviceindex:"2",name:"涡轮增压",serviceKey:"flowmode",list:[]},{serviceindex:"3",name:"机械增压",serviceKey:"flowmode",list:[]}]},{name:"发动机布局",engName:"enginelayout",list:[{serviceindex:"1",name:"横置",serviceKey:"enginelayout",list:[]},{serviceindex:"2",name:"纵置",serviceKey:"enginelayout",list:[]}]},{name:"环保标准",engName:"greenstandards",list:[{serviceindex:"1",name:"国四",serviceKey:"greenstandards",list:[]},{serviceindex:"2",name:"国五",serviceKey:"greenstandards",list:[]},{serviceindex:"3",name:"国六",serviceKey:"greenstandards",list:[]}]},{name:"供油方式",engName:"oilsupply",list:[{serviceindex:"1",name:"直喷",serviceKey:"oilsupply",list:[]},{serviceindex:"2",name:"多点电喷",serviceKey:"oilsupply",list:[]},{serviceindex:"3",name:"混合喷射",serviceKey:"oilsupply",list:[]}]},{name:"燃油标号",engName:"fuellabel",list:[{serviceindex:"1",name:"92号",serviceKey:"fuellabel",list:[]},{serviceindex:"2",name:"95号",serviceKey:"fuellabel",list:[]},{serviceindex:"3",name:"98号",serviceKey:"fuellabel",list:[]},{serviceindex:"4",name:"柴油",serviceKey:"fuellabel",list:[]}]}]},{name:"车身参数",list:[{name:"车身结构",engName:"structid",list:[{serviceindex:"1",name:"两厢",serviceKey:"structid",list:[]},{serviceindex:"2",name:"三厢",serviceKey:"structid",list:[]},{serviceindex:"3",name:"掀背",serviceKey:"structid",list:[]},{serviceindex:"4",name:"旅行车",serviceKey:"structid",list:[]},{serviceindex:"7",name:"硬顶跑车",serviceKey:"structid",list:[]},{serviceindex:"5",name:"硬顶敞篷",serviceKey:"structid",list:[]},{serviceindex:"6",name:"软顶敞篷",serviceKey:"structid",list:[]},{serviceindex:"1000",name:"跨界车",serviceKey:"structid",list:[{serviceindex:"1000",name:"全部跨界车",serviceKey:"structid"},{serviceindex:"14",name:"两厢跨界车",serviceKey:"structid"},{serviceindex:"13",name:"三厢跨界车",serviceKey:"structid"},{serviceindex:"15",name:"旅行跨界车",serviceKey:"structid"},{serviceindex:"16",name:"SUV跨界车",serviceKey:"structid"}]}]},{name:"座位数",engName:"seatsnum",list:[{serviceindex:"2",name:"2座",serviceKey:"seatsnum",list:[]},{serviceindex:"4",name:"4座",serviceKey:"seatsnum",list:[]},{serviceindex:"5",name:"5座",serviceKey:"seatsnum",list:[]},{serviceindex:"6",name:"6座",serviceKey:"seatsnum",list:[]},{serviceindex:"7",name:"7座",serviceKey:"seatsnum",list:[]},{serviceindex:"8",name:"7座以上",serviceKey:"seatsnum",list:[]}]}]},{name:"底盘制动",list:[{name:"驱动方式",engName:"driveform",list:[{serviceindex:"1",name:"前驱",serviceKey:"driveform",list:[]},{serviceindex:"2",name:"后驱",serviceKey:"driveform",list:[]},{serviceindex:"3",name:"四驱",serviceKey:"driveform",list:[]}]},{name:"四驱形式",engName:"fourdrivetype",list:[{serviceindex:"1",name:"全时四驱",serviceKey:"fourdrivetype",list:[]},{serviceindex:"2",name:"分时四驱",serviceKey:"fourdrivetype",list:[]},{serviceindex:"3",name:"适时四驱",serviceKey:"fourdrivetype",list:[]}]},{name:"车体结构",engName:"fourdrivebodystruct",list:[{serviceindex:"1",name:"承载式车身",serviceKey:"fourdrivebodystruct",list:[]},{serviceindex:"2",name:"非承载式车身",serviceKey:"fourdrivebodystruct",list:[]}]},{name:"中央差速器结构",engName:"centraldiffstruct",list:[{serviceindex:"1",name:"托森",serviceKey:"centraldiffstruct",list:[]},{serviceindex:"2",name:"多片离合器",serviceKey:"centraldiffstruct",list:[]},{serviceindex:"3",name:"冠状齿轮",serviceKey:"centraldiffstruct",list:[]}]},{name:"驻车制动类型",engName:"braketype",list:[{serviceindex:"1",name:"手刹",serviceKey:"braketype",list:[]},{serviceindex:"2",name:"脚刹",serviceKey:"braketype",list:[]},{serviceindex:"3",name:"电子驻车",serviceKey:"braketype",list:[]}]}]},{name:"安全配置",list:[{name:"安全配置",engName:"safeconfig",list:[{serviceindex:"1001",name:"气囊",serviceKey:"mainconfig",list:[{name:"全部气囊",serviceindex:"1001",serviceKey:"mainconfig"},{name:"前排侧气囊",serviceindex:"1001_3",serviceKey:"subconfig"},{name:"后排侧气囊",serviceindex:"1001_4",serviceKey:"subconfig"},{name:"前排头部气囊",serviceindex:"1001_5",serviceKey:"subconfig"},{name:"后排头部气囊",serviceindex:"1001_6",serviceKey:"subconfig"},{name:"膝部气囊",serviceindex:"1001_m4",serviceKey:"subconfig"},{name:"副驾驶座垫式气囊",serviceindex:"1001_m228",serviceKey:"subconfig"},{name:"前排中间气囊",serviceindex:"1001_m231",serviceKey:"subconfig"},{name:"后排安全带式气囊",serviceindex:"1001_m193",serviceKey:"subconfig"},{name:"后排座椅防下滑气囊",serviceindex:"1001_m229",serviceKey:"subconfig"},{name:"后排中央安全气囊",serviceindex:"1001_m194",serviceKey:"subconfig"}]},{serviceindex:"147",name:"胎压监测装置",serviceKey:"mainconfig",list:[]},{serviceindex:"18",name:"ESP稳定系统",serviceKey:"mainconfig",list:[]},{serviceindex:"107",name:"并线辅助",serviceKey:"mainconfig",list:[]},{serviceindex:"202",name:"车道保持辅助系统",serviceKey:"mainconfig",list:[]},{serviceindex:"108",name:"车道偏离预警系统",serviceKey:"mainconfig",list:[]},{serviceindex:"109",name:"主动刹车/主动安全系统",serviceKey:"mainconfig",list:[]},{serviceindex:"6",name:"零胎压继续行驶",serviceKey:"mainconfig",list:[]},{serviceindex:"8",name:"ISOFIX儿童座椅接口",serviceKey:"mainconfig",list:[]},{serviceindex:"111",name:"夜视系统",serviceKey:"mainconfig",list:[]},{serviceindex:"196",name:"道路交通标识识别",serviceKey:"mainconfig",list:[]},{serviceindex:"195",name:"行人保护",serviceKey:"mainconfig",list:[]}]}]},{name:"辅助/操控配置",list:[{name:"辅助/操控配置",engName:"manipulationconfig",list:[{serviceindex:"1700000",name:"前雷达",serviceKey:"mainconfig",list:[]},{serviceindex:"1800000",name:"倒车雷达",serviceKey:"mainconfig",list:[]},{serviceindex:"16400000",name:"倒车影像",serviceKey:"mainconfig",list:[]},{serviceindex:"16500000",name:"全景摄像头",serviceKey:"mainconfig",list:[]},{serviceindex:"20",name:"自动驻车",serviceKey:"mainconfig",list:[]},{serviceindex:"105",name:"自动泊车入位",serviceKey:"mainconfig",list:[]},{serviceindex:"16700000",name:"定速巡航",serviceKey:"mainconfig",list:[]},{serviceindex:"16800000,16900000",name:"自适应巡航",serviceKey:"mainconfig",list:[]},{serviceindex:"19",name:"上坡辅助",serviceKey:"mainconfig",list:[]},{serviceindex:"21",name:"陡坡缓降",serviceKey:"mainconfig",list:[]},{serviceindex:"152",name:"可变悬架",serviceKey:"mainconfig",list:[{name:"全部可变悬架",serviceindex:"152",serviceKey:"mainconfig"},{name:"悬架软硬可调",serviceindex:"152_177",serviceKey:"subconfig"},{name:"悬挂高低可调",serviceindex:"152_178",serviceKey:"subconfig"}]},{serviceindex:"23",name:"空气悬架",serviceKey:"mainconfig",list:[]},{serviceindex:"24",name:"可变转向比",serviceKey:"mainconfig",list:[]},{serviceindex:"110",name:"整体主动转向系统",serviceKey:"mainconfig",list:[]},{serviceindex:"106",name:"发动机启停技术",serviceKey:"mainconfig",list:[]},{serviceindex:"153",name:"限滑差速器/差速锁",serviceKey:"mainconfig",list:[{name:"全部限滑差速器/差速锁",serviceindex:"153",serviceKey:"mainconfig"},{name:"前桥限滑差速器",serviceindex:"153_179",serviceKey:"subconfig"},{name:"后桥限滑差速器",serviceindex:"153_180",serviceKey:"subconfig"},{name:"前桥差速锁",serviceindex:"153_181",serviceKey:"subconfig"},{name:"后桥差速锁",serviceindex:"153_182",serviceKey:"subconfig"}]},{serviceindex:"26",name:"中央差速器锁止",serviceKey:"mainconfig",list:[]}]}]},{name:"外部/防盗配置",list:[{name:"外部/防盗配置",engName:"outrconfig",list:[{serviceindex:"154",name:"天窗类型",serviceKey:"mainconfig",list:[{name:"全部天窗类型",serviceindex:"154",serviceKey:"mainconfig"},{name:"电动天窗",serviceindex:"154_183",serviceKey:"subconfig"},{name:"分段式天窗",serviceindex:"154_415,154_515,154_540",serviceKey:"subconfig"},{name:"全景天窗",serviceindex:"154_392,154_413,154_414",serviceKey:"subconfig"}]},{serviceindex:"34",name:"电动后备厢",serviceKey:"mainconfig",list:[]},{serviceindex:"115",name:"感应后备厢",serviceKey:"mainconfig",list:[]},{serviceindex:"12",name:"无钥匙启动系统",serviceKey:"mainconfig",list:[]},{serviceindex:"13",name:"无钥匙进入系统",serviceKey:"mainconfig",list:[]},{serviceindex:"156",name:"电动吸合门",serviceKey:"mainconfig",list:[]},{serviceindex:"159",name:"远程启动",serviceKey:"mainconfig",list:[]},{serviceindex:"203",name:"主动闭合式进气格栅",serviceKey:"mainconfig",list:[]},{serviceindex:"1004",name:"智能钥匙",serviceKey:"mainconfig",list:[{name:"全部智能钥匙",serviceindex:"1004",serviceKey:"mainconfig"},{name:"触控液晶屏钥匙",serviceindex:"1004_202",serviceKey:"subconfig"},{name:"蓝牙钥匙",serviceindex:"1004_579",serviceKey:"subconfig"},{name:"NFC/RFID钥匙",serviceindex:"1004_598",serviceKey:"subconfig"},{name:"UWB数字钥匙",serviceindex:"1004_695",serviceKey:"subconfig"}]},{serviceindex:"233",name:"隐藏电动门把手",serviceKey:"mainconfig",list:[]},{serviceindex:"232",name:"无框设计车门",serviceKey:"mainconfig",list:[]},{serviceindex:"1003",name:"电动侧滑门",serviceKey:"mainconfig",list:[{name:"全部电动侧滑门",serviceindex:"1003",serviceKey:"mainconfig"},{name:"右侧电动",serviceindex:"1003_196",serviceKey:"subconfig"},{name:"右侧电动左侧手动",serviceindex:"1003_197",serviceKey:"subconfig"},{name:"双侧电动",serviceindex:"1003_199",serviceKey:"subconfig"},{name:"电动",serviceindex:"1003_560",serviceKey:"subconfig"}]}]}]},{name:"内部配置",list:[{name:"内部配置",engName:"innerconfig",list:[{serviceindex:"160",name:"方向盘材质",serviceKey:"mainconfig",list:[{name:"全部方向盘材质",serviceindex:"160",serviceKey:"mainconfig"},{name:"塑料",serviceindex:"160_205",serviceKey:"subconfig"},{name:"皮质",serviceindex:"160_206",serviceKey:"subconfig"},{name:"真皮",serviceindex:"160_207",serviceKey:"subconfig"},{name:"Alcantara",serviceindex:"160_477",serviceKey:"subconfig"}]},{serviceindex:"38",name:"多功能方向盘",serviceKey:"mainconfig",list:[]},{serviceindex:"39",name:"方向盘换挡",serviceKey:"mainconfig",list:[]},{serviceindex:"40",name:"方向盘加热",serviceKey:"mainconfig",list:[]},{serviceindex:"21000000",name:"方向盘电动调节",serviceKey:"mainconfig",list:[]},{serviceindex:"116",name:"全液晶仪表盘",serviceKey:"mainconfig",list:[]},{serviceindex:"162",name:"行车电脑显示屏",serviceKey:"mainconfig",list:[]},{serviceindex:"163",name:"手机无线充电",serviceKey:"mainconfig",list:[]},{serviceindex:"45",name:"HUD抬头数字显示",serviceKey:"mainconfig",list:[]},{serviceindex:"131",name:"主动降噪",serviceKey:"mainconfig",list:[]},{serviceindex:"130",name:"内置行车记录仪",serviceKey:"mainconfig",list:[]}]}]},{name:"座椅配置",list:[{name:"座椅配置",engName:"seatconfig",list:[{serviceindex:"192",name:"座椅材质",serviceKey:"mainconfig",list:[{name:"全部座椅材质",serviceindex:"192",serviceKey:"mainconfig"},{name:"织物",serviceindex:"192_388,192_451,192_472,192_475",serviceKey:"subconfig"},{name:"仿皮",serviceindex:"192_389,192_451,192_476",serviceKey:"subconfig"},{name:"真皮",serviceindex:"192_390,192_471,192_472,192_473",serviceKey:"subconfig"},{name:"Alcantara",serviceindex:"192_474,192_475,192_476",serviceKey:"subconfig"}]},{serviceindex:"51",name:"前排座椅电动调节",serviceKey:"mainconfig",list:[{name:"全部前排座椅电动调节",serviceindex:"51",serviceKey:"mainconfig"},{name:"主驾驶",serviceindex:"51_19",serviceKey:"subconfig"},{name:"副驾驶",serviceindex:"51_20",serviceKey:"subconfig"}]},{serviceindex:"164",name:"主驾座椅调节方式",serviceKey:"mainconfig",list:[{name:"全部主驾座椅调节方式",serviceindex:"164",serviceKey:"mainconfig"},{name:"高低调节",serviceindex:"164_221,164_222",serviceKey:"subconfig"},{name:"腰部调节",serviceindex:"164_478,164_479",serviceKey:"subconfig"},{name:"肩部调节",serviceindex:"164_223",serviceKey:"subconfig"},{name:"腿托调节",serviceindex:"164_224",serviceKey:"subconfig"}]},{serviceindex:"165",name:"副驾座椅调节方式",serviceKey:"mainconfig",list:[{name:"全部副驾座椅调节方式",serviceindex:"165",serviceKey:"mainconfig"},{name:"高低调节",serviceindex:"165_227,165_228",serviceKey:"subconfig"},{name:"腰部调节",serviceindex:"165_481,165_482",serviceKey:"subconfig"},{name:"肩部调节",serviceindex:"165_229",serviceKey:"subconfig"},{name:"腿托调节",serviceindex:"165_230",serviceKey:"subconfig"}]},{serviceindex:"167",name:"前排座椅功能",serviceKey:"mainconfig",list:[{name:"全部前排座椅功能",serviceindex:"167",serviceKey:"mainconfig"},{name:"加热",serviceindex:"167_236,167_441",serviceKey:"subconfig"},{name:"通风",serviceindex:"167_237,167_442",serviceKey:"subconfig"},{name:"按摩",serviceindex:"167_238,167_443",serviceKey:"subconfig"}]},{serviceindex:"166",name:"电动座椅记忆功能",serviceKey:"mainconfig",list:[{name:"全部电动座椅记忆功能",serviceindex:"166",serviceKey:"mainconfig"},{name:"主驾驶",serviceindex:"166_233",serviceKey:"subconfig"},{name:"副驾驶",serviceindex:"166_234",serviceKey:"subconfig"},{name:"后排座椅",serviceindex:"166_235",serviceKey:"subconfig"}]},{serviceindex:"168",name:"后排座椅功能",serviceKey:"mainconfig",list:[{name:"全部后排座椅功能",serviceindex:"168",serviceKey:"mainconfig"},{name:"加热",serviceindex:"168_239",serviceKey:"subconfig"},{name:"通风",serviceindex:"168_240",serviceKey:"subconfig"},{name:"按摩",serviceindex:"168_241",serviceKey:"subconfig"}]},{serviceindex:"61",name:"中央扶手",serviceKey:"mainconfig",list:[{name:"全部中央扶手",serviceindex:"61",serviceKey:"mainconfig"},{name:"前排",serviceindex:"61_29",serviceKey:"subconfig"},{name:"后排",serviceindex:"61_30",serviceKey:"subconfig"}]},{serviceindex:"169",name:"可加热/制冷杯架",serviceKey:"mainconfig",list:[]},{serviceindex:"54",name:"第二排座椅电动调节",serviceKey:"mainconfig",list:[]},{serviceindex:"170",name:"第二排座椅电动调节方式",serviceKey:"mainconfig",list:[{name:"全部第二排座椅电动调节方式",serviceindex:"170",serviceKey:"mainconfig"},{name:"前后调节",serviceindex:"170_244",serviceKey:"subconfig"},{name:"靠背调节",serviceindex:"170_245",serviceKey:"subconfig"},{name:"高低调节",serviceindex:"170_246",serviceKey:"subconfig"},{name:"腰部调节",serviceindex:"170_247",serviceKey:"subconfig"},{name:"肩部调节",serviceindex:"170_248",serviceKey:"subconfig"},{name:"腿托调节",serviceindex:"170_249",serviceKey:"subconfig"}]},{serviceindex:"134",name:"第二排独立座椅",serviceKey:"mainconfig",list:[]},{serviceindex:"207",name:"后排小桌板",serviceKey:"mainconfig",list:[]},{serviceindex:"133",name:"后排电动调节副驾驶位座椅",serviceKey:"mainconfig",list:[]},{serviceindex:"171",name:"后排座椅放倒方式",serviceKey:"mainconfig",list:[{name:"全部后排座椅放倒方式",serviceindex:"171",serviceKey:"mainconfig"},{name:"比例放倒",serviceindex:"171_250",serviceKey:"subconfig"},{name:"整体放倒",serviceindex:"171_251",serviceKey:"subconfig"}]},{serviceindex:"1006",name:"座椅布局",serviceKey:"mainconfig",list:[{name:"全部座椅布局",serviceindex:"1006",serviceKey:"mainconfig"},{name:"2-3-2",serviceindex:"1006_401",serviceKey:"subconfig"},{name:"2-2-2",serviceindex:"1006_402",serviceKey:"subconfig"},{name:"2-2-3",serviceindex:"1006_403",serviceKey:"subconfig"}]}]}]},{name:"多媒体配置",list:[{name:"多媒体配置",engName:"mediaconfig",list:[{serviceindex:"172",name:"中控液晶屏",serviceKey:"mainconfig",list:[]},{serviceindex:"63",name:"GPS导航",serviceKey:"mainconfig",list:[]},{serviceindex:"67",name:"蓝牙/车载电话",serviceKey:"mainconfig",list:[]},{serviceindex:"1005",name:"手机互联/映射",serviceKey:"mainconfig",list:[{name:"全部手机互联/映射",serviceindex:"1005",serviceKey:"mainconfig"},{name:"原厂互联/映射",serviceindex:"1005_483",serviceKey:"subconfig"},{name:"支持CarPlay",serviceindex:"1005_259",serviceKey:"subconfig"},{name:"支持CarLife",serviceindex:"1005_260",serviceKey:"subconfig"},{name:"支持HiCar",serviceindex:"1005_693",serviceKey:"subconfig"}]},{serviceindex:"143",name:"车联网",serviceKey:"mainconfig",list:[]},{serviceindex:"211",name:"语音识别控制系统",serviceKey:"mainconfig",list:[]},{serviceindex:"176",name:"外接音源接口",serviceKey:"mainconfig",list:[{name:"全部外接音源接口",serviceindex:"176",serviceKey:"mainconfig"},{name:"USB",serviceindex:"176_264",serviceKey:"subconfig"},{name:"AUX",serviceindex:"176_265",serviceKey:"subconfig"},{name:"HDMI",serviceindex:"176_266",serviceKey:"subconfig"},{name:"SD",serviceindex:"176_267",serviceKey:"subconfig"},{name:"Type-C",serviceindex:"176_268",serviceKey:"subconfig"}]},{serviceindex:"1002",name:"热门扬声器品牌",serviceKey:"mainconfig",list:[{name:"全部热门扬声器品牌",serviceindex:"1002",serviceKey:"mainconfig"},{name:"Burmester柏林之声",serviceindex:"1002_288",serviceKey:"subconfig"},{name:"Bang&Olufsen",serviceindex:"1002_284",serviceKey:"subconfig"},{name:"Harman/Kardon哈曼卡顿",serviceindex:"1002_289",serviceKey:"subconfig"},{name:"Meridian英国之宝",serviceindex:"1002_287",serviceKey:"subconfig"},{name:"BOSE",serviceindex:"1002_275",serviceKey:"subconfig"},{name:"Bowers&Wilkins宝华韦健",serviceindex:"1002_291",serviceKey:"subconfig"},{name:"Dynaudio丹拿",serviceindex:"1002_283",serviceKey:"subconfig"},{name:"Infinity燕飞利仕",serviceindex:"1002_286",serviceKey:"subconfig"}]},{serviceindex:"175",name:"后排液晶屏",serviceKey:"mainconfig",list:[]},{serviceindex:"117",name:"220V/230V电源",serviceKey:"mainconfig",list:[]},{serviceindex:"226",name:"OTA升级",serviceKey:"mainconfig",list:[]},{serviceindex:"227",name:"面部识别",serviceKey:"mainconfig",list:[]}]}]},{name:"灯光配置",list:[{name:"灯光配置",engName:"lampconfig",list:[{serviceindex:"180",name:"前大灯光源",serviceKey:"mainconfig",list:[{name:"全部前大灯光源",serviceindex:"180",serviceKey:"mainconfig"},{name:"卤素",serviceindex:"180_302",serviceKey:"subconfig"},{name:"氙气",serviceindex:"180_303",serviceKey:"subconfig"},{name:"LED",serviceindex:"180_304",serviceKey:"subconfig"},{name:"激光",serviceindex:"180_305",serviceKey:"subconfig"}]},{serviceindex:"78",name:"自动头灯",serviceKey:"mainconfig",list:[]},{serviceindex:"77",name:"LED日间行车灯",serviceKey:"mainconfig",list:[]},{serviceindex:"79",name:"转向辅助灯",serviceKey:"mainconfig",list:[]},{serviceindex:"80",name:"转向头灯",serviceKey:"mainconfig",list:[]},{serviceindex:"118",name:"自适应远近光",serviceKey:"mainconfig",list:[]},{serviceindex:"183",name:"车内氛围灯",serviceKey:"mainconfig",list:[]},{serviceindex:"215",name:"灯光特色功能",serviceKey:"mainconfig",list:[{name:"全部灯光特色功能",serviceindex:"215",serviceKey:"mainconfig"},{name:"矩阵式",serviceindex:"215_408",serviceKey:"subconfig"},{name:"几何多光束",serviceindex:"215_409",serviceKey:"subconfig"},{name:"像素式",serviceindex:"215_522",serviceKey:"subconfig"}]}]}]},{name:"玻璃/后视镜配置",list:[{name:"玻璃/后视镜配置",engName:"glassconfig",list:[{serviceindex:"184",name:"车窗一键升降",serviceKey:"mainconfig",list:[]},{serviceindex:"86",name:"车窗防夹手",serviceKey:"mainconfig",list:[]},{serviceindex:"189",name:"感应雨刷器",serviceKey:"mainconfig",list:[]},{serviceindex:"87",name:"防紫外线玻璃",serviceKey:"mainconfig",list:[]},{serviceindex:"218",name:"多层隔音玻璃",serviceKey:"mainconfig",list:[]},{serviceindex:"95",name:"后排隐私玻璃",serviceKey:"mainconfig",list:[]},{serviceindex:"187",name:"后排侧遮阳帘",serviceKey:"mainconfig",list:[]},{serviceindex:"93",name:"后风挡遮阳帘",serviceKey:"mainconfig",list:[]},{serviceindex:"185",name:"外后视镜功能",serviceKey:"mainconfig",list:[{name:"全部外后视镜功能",serviceindex:"185",serviceKey:"mainconfig"},{name:"电动折叠",serviceindex:"185_322",serviceKey:"subconfig"},{name:"外后视镜加热",serviceindex:"185_324",serviceKey:"subconfig"},{name:"自动防眩目",serviceindex:"185_327",serviceKey:"subconfig"},{name:"倒车自动下翻",serviceindex:"185_325",serviceKey:"subconfig"}]},{serviceindex:"186",name:"内后视镜功能",serviceKey:"mainconfig",list:[{name:"全部内后视镜功能",serviceindex:"186",serviceKey:"mainconfig"},{name:"自动防眩目",serviceindex:"186_329",serviceKey:"subconfig"},{name:"流媒体后视镜",serviceindex:"186_331",serviceKey:"subconfig"}]}]}]},{name:"空调",list:[{name:"空调",engName:"airconditionconfig",list:[{serviceindex:"34500000",name:"自动空调",serviceKey:"mainconfig",list:[]},{serviceindex:"220",name:"车内PM2.5过滤装置",serviceKey:"mainconfig",list:[]},{serviceindex:"221",name:"负离子发生器",serviceKey:"mainconfig",list:[]},{serviceindex:"144",name:"车载空气净化器",serviceKey:"mainconfig",list:[]},{serviceindex:"100",name:"后排独立空调",serviceKey:"mainconfig",list:[]},{serviceindex:"101",name:"后排出风口",serviceKey:"mainconfig",list:[]},{serviceindex:"104",name:"车载冰箱",serviceKey:"mainconfig",list:[]}]}]},{name:"智能硬件",list:[{name:"智能硬件",engName:"intelligenthardware",list:[{serviceindex:"247",name:"自动驾驶芯片",serviceKey:"mainconfig",list:[]},{serviceindex:"251",name:"毫米波雷达",serviceKey:"mainconfig",list:[]},{serviceindex:"252",name:"激光雷达",serviceKey:"mainconfig",list:[]}]}]}],n={name:"排序",engName:"orderid",list:[{serviceindex:"40",name:"销量高",serviceKey:"orderid",list:[]},{serviceindex:"2",name:"价格低",serviceKey:"orderid",list:[]},{serviceindex:"3",name:"价格高",serviceKey:"orderid",list:[]},{serviceindex:"1",name:"关注高",serviceKey:"orderid",list:[]},{serviceindex:"6",name:"油耗低",serviceKey:"orderid",list:[]},{serviceindex:"5",name:"续航高",serviceKey:"orderid",list:[]},{serviceindex:"8",name:"充电快",serviceKey:"orderid",list:[]},{serviceindex:"7",name:"降幅大",serviceKey:"orderid",list:[]}]},s=exports.filterDefaultHeadList=function(){var s=[].concat(e(i[0].list),[n]),c=["levelid","price","orderid"],r=s.filter((function(e){return c.includes(e.engName)})),v=[];return r.forEach((function(e){"levelid"==e.engName&&(v[0]=e),"price"==e.engName&&(v[1]=e),"orderid"==e.engName&&(v[2]=e)})),v},c=exports.filterCheckList=function(){var e=[].concat(i,[n]),s=[];return e.forEach((function(e){e.list.forEach((function(e){e.list&&e.list.length>0&&e.list.forEach((function(e){e.list&&e.list.length>0&&e.list.forEach((function(e){s.push(e.serviceKey)})),s.push(e.serviceKey)})),s.push(e.engName||e.serviceKey)}))})),s=Array.from(new Set(s))};module.exports={conditionData:i,filterDefaultHeadList:s(),checkList:c()};
},{isPage:false,isComponent:false,currentFile:'tool-package/utils/conditionData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/utils/finance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getInquiryOptions=exports.getCurrentByKey=void 0;var e=require("../../@babel/runtime/helpers/toConsumableArray"),r={key:"annualIncome",name:"月收入",nameStr:"月收入",errorText:"请选择月收入",current:99,options:[{key:34,value:"1万以下"},{key:35,value:"1~2万"},{key:17,value:"2万以上"}]},n={key:"insurance",name:"是否有公积金/社保",errorText:"请选择公积金或社保",nameStr:"是否有社保",errorTextStr:"请选择社保",current:99,options:[{key:1,value:"有"},{key:0,value:"无"}]},t={key:"buyTime",name:"意向选车时间",errorText:"请选择意向选车时间",nameStr:"意向选车时间",errorTextStr:"请选择意向选车时间",current:99,options:[{key:3,value:"7天内"},{key:11,value:"15天内"},{key:4,value:"30天内"}]},a={key:"marital",name:"婚姻状况",errorText:"请选择婚姻状况",current:99,options:[{key:"0",value:"是"},{key:"1",value:"否"}]};exports.getInquiryOptions=function(u){var o=[];return u.indexOf("annualIncome")>=0&&(o=[].concat(e(o),[r])),u.indexOf("insurance")>=0&&(o=[].concat(e(o),[n])),u.indexOf("buyTime")>=0&&(o=[].concat(e(o),[t])),u.indexOf("marital")>=0&&(o=[].concat(e(o),[a])),o},exports.getCurrentByKey=function(e,r){return e.filter((function(e){return e.key===r}))[0].current};
},{isPage:false,isComponent:false,currentFile:'tool-package/utils/finance.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("tool-package/utils/helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserInfo=void 0;exports.getUserInfo=function(){return new Promise((function(e){var s=wx.getStorageSync("cachekey.userinfo");s&&s.data?e({userid:s.data.userid,session:s.data.session,nickname:s.data.nickname,headimage:s.data.headimage}):e({userid:0,session:""})}))};
},{isPage:false,isComponent:false,currentFile:'tool-package/utils/helper.js'});$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./tool-package/components/app-navbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/app-navbar/index.wxml'] = [$gwx10_XC_0, './tool-package/components/app-navbar/index.wxml'];else __wxAppCode__['tool-package/components/app-navbar/index.wxml'] = $gwx10_XC_0( './tool-package/components/app-navbar/index.wxml' );
	;__wxRoute = "tool-package/components/app-navbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/app-navbar/index.js";define("tool-package/components/app-navbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=(t=require("../../../utils/util.js"))&&t.__esModule?t:{default:t};var a=null,n=null;function i(t,e){t=t.split("."),e=e.split(".");for(var a=Math.max(t.length,e.length);t.length<a;)t.push("0");for(;e.length<a;)e.push("0");for(var n=0;n<a;n++){var i=parseInt(t[n]),o=parseInt(e[n]);if(i>o)return 1;if(i<o)return-1}return 0}Component({properties:{zIndex:{type:Number,value:200},setSpace:{type:Boolean,value:!0,observer:function(t,e){this.data.__compLoaded&&this.initBlockInfo()}}},data:{__compLoaded:!1,statusBarHeight:0,menuHeight:0,menuStyle:"",navBarStyle:"",titleBarStyle:""},lifetimes:{attached:function(){this.data.__compLoaded=!0,this.initBlockInfo()}},methods:{backClick:function(){1!==getCurrentPages().length?wx.navigateBack():wx.reLaunch({url:"/pages/home/index"})},initBlockInfo:function(){var t=a=a||getApp().globalData.systemInfo||wx.getSystemInfoSync(),o=t.windowWidth,r=t.statusBarHeight,h=this.data,s=h.zIndex,u=h.setSpace;n||(n=e.default.getScreenInfo());var l=40,p=[];p.push(a.model.toLowerCase().indexOf("window")>=0),p.push(a.platform.toLowerCase().indexOf("window")>=0),p.includes(!0)&&i(a.version,"3.0.0")>=0&&(n.top>8&&(n.top=8),n.left=n.right);var c=[];c.push(a.model.toLowerCase().indexOf("mac")>=0),c.push(a.platform.toLowerCase().indexOf("mac")>=0),c.includes(!0)&&i(a.version,"7.0.0")<0&&(n.top>8&&(n.top=8),n.left=n.right);try{l=n.height+2*(n.top-r)}catch(t){}var d,g;d=o-n.right,g=2*(o-n.right)+n.width;var f=[];u&&f.push("height: ".concat(r+l,"px;"));var v=[];v.push("height: ".concat(r+l,"px;")),v.push("z-index: ".concat(s,";"));var m=[];m.push("height: ".concat(l,"px;")),m.push("padding-left: ".concat(d,"px;")),m.push("padding-right: ".concat(g,"px;"));var x=[];x.push("width: ".concat(n.width/2,"px;")),x.push("height: ".concat(n.height,"px;"));var w=x.join(" "),y=v.join(" "),B=m.join(" ");this.setData({menuStyle:w,titleBarStyle:B,statusBarHeight:r,navBarFixedStyle:y,menuHeight:n.height,navBoxStyle:f.join(" ")})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/app-navbar/index.js'});require("tool-package/components/app-navbar/index.js");$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./tool-package/components/brand-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/brand-box/index.wxml'] = [$gwx10_XC_1, './tool-package/components/brand-box/index.wxml'];else __wxAppCode__['tool-package/components/brand-box/index.wxml'] = $gwx10_XC_1( './tool-package/components/brand-box/index.wxml' );
	;__wxRoute = "tool-package/components/brand-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/brand-box/index.js";define("tool-package/components/brand-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,value:[]}},data:{},methods:{tapBrandItem:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("brandTap",e)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/brand-box/index.js'});require("tool-package/components/brand-box/index.js");$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./tool-package/components/finance-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/finance-box/index.wxml'] = [$gwx10_XC_2, './tool-package/components/finance-box/index.wxml'];else __wxAppCode__['tool-package/components/finance-box/index.wxml'] = $gwx10_XC_2( './tool-package/components/finance-box/index.wxml' );
	;__wxRoute = "tool-package/components/finance-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/finance-box/index.js";define("tool-package/components/finance-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemdata:Object},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/finance-box/index.js'});require("tool-package/components/finance-box/index.js");$gwx10_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_3 || [];
function gz$gwx10_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-main'])
Z([[7],[3,'showCode']])
Z([[7],[3,'showOther']])
Z([[7],[3,'inquiryOptions']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'annualIncome']],[[7],[3,'showAnnualIncome']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'insurance']],[[7],[3,'showInsurance']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'buyTime']],[[7],[3,'showBuyTime']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'advantage']],[3,'providerId']],[1,0]],[[2,'>'],[[6],[[7],[3,'advantageOptions']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_3=true;
var x=['./tool-package/components/finance-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_3_1()
var cF=_n('view')
_rz(z,cF,'class',0,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,1,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,5,tM,aL,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,6,tM,aL,gg)){xQ.wxVkey=1
}
var oR=_v()
_(eN,oR)
if(_oz(z,7,tM,aL,gg)){oR.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
return eN
}
oJ.wxXCkey=2
_2z(z,3,lK,e,s,gg,oJ,'item','index','index')
}
var cI=_v()
_(cF,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/finance-popup/index.wxml'] = [$gwx10_XC_3, './tool-package/components/finance-popup/index.wxml'];else __wxAppCode__['tool-package/components/finance-popup/index.wxml'] = $gwx10_XC_3( './tool-package/components/finance-popup/index.wxml' );
	;__wxRoute = "tool-package/components/finance-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/finance-popup/index.js";define("tool-package/components/finance-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=d(require("../../../utils/cache/cacheutil.js")),r=d(require("../../../requests/request.js")),o=d(require("../../../utils/debounce.js")),s=d(require("../../../utils/util.js")),u=require("../../utils/finance.js"),c=require("../../../utils/verify");function d(e){return e&&e.__esModule?e:{default:e}}Component({properties:{show:{type:Boolean,value:!1,observer:"changePopShowStatus"},linkid:String,originType:{type:Number,value:0},activityType:{type:Number,value:0},specInfo:{type:Object},cityInfo:{type:Object,value:{cityId:0,cityName:""}},buyCity:{type:Object},title:{type:String,value:"立即咨询"},subTitle:{type:String,value:"专业顾问将再第一时间告知您优惠政策"},advantage:{type:Object,value:{providerId:0}},advantageList:{type:Array,value:[],observer:"changeAdvantageList"}},lifetimes:{attached:function(){var e=this;i.default.get("cachekey.InquName").then((function(t){e.setData({submitName:t})})),i.default.get(i.default.USERPHONE).then((function(t){if(!t)throw i.default.remove(i.default.USERPHONE),0;e.setData({submitPhone:t})})).catch((function(t){i.default.get(i.default.InquPhone).then((function(t){t?e.setData({submitPhone:t}):e.setData({showCode:!0})})).catch((function(){e.setData({showCode:!0})}))}))}},data:{inquiryOptions:(0,u.getInquiryOptions)("annualIncome-insurance-buyTime"),showOther:!1,submitName:"客户",submitPhone:"",showAnnualIncome:!0,showInsurance:!0,showBuyTime:!0,checkXieyi:!1,advantageOptions:[],statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},methods:{changePopShowStatus:function(e){var t=this.data.inquiryOptions;e&&t.length>0&&this.setData({inquiryOptions:t.map((function(e){return a(a({},e),{},{current:99})}))})},changeAdvantageList:function(e){console.log("产品方案-商家",e),this.setData({showOther:e.length>0,advantageOptions:e})},closeClick:function(){this.triggerEvent("close")},selectCity:function(){this.triggerEvent("city")},submitPhoneCin:function(e){this.setData({showCode:!0,submitPhone:e.detail.value})},submitCodeCin:function(e){this.setData({codeValue:e.detail.value})},selectOptions:(0,o.default)((function(e){var t=e.currentTarget.dataset,a=t.index,i=t.item,r="inquiryOptions[".concat(a,"].current");this.setData(n({},r,i.key))}),300),selectAdvantage:(0,o.default)((function(e){var t=e.currentTarget.dataset,a=t.index,i=t.item,r=this.data.advantageOptions.filter((function(e){return!e.__disabled}));if(i.__disabled||1!==r.length){var o="advantageOptions[".concat(a,"].__disabled");this.setData(n({},o,!i.__disabled))}else wx.showToast({icon:"none",title:"请至少选择一个商家"})}),300),checkXieyi:(0,o.default)((function(){this.setData({checkXieyi:!this.data.checkXieyi})}),300),readXieyi:(0,o.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/agreed"))})}),300),readShengming:(0,o.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/announcement"))})}),300),inquiryClick:(0,o.default)(function(){var n=t(e().mark((function t(n){var a,i,r,o,d,l,h,p,y,f,b,m,g,v,w,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,i=a.linkid,r=a.originType,o=a.activityType,d=a.buyCity,l=a.specInfo,h=a.cityInfo,p=a.showOther,y=a.advantage,f=a.checkXieyi,b=a.submitPhone,m=a.inquiryOptions,g=a.advantageOptions,0===o&&wx.showToast({icon:"none",title:"无3级签"}),d.cityId){e.next=5;break}return wx.showToast({icon:"none",title:"请先选择提车城市"}),e.abrupt("return");case 5:if(!(v=s.default.regExpPhone(b))){e.next=9;break}return wx.showToast({icon:"none",title:v}),e.abrupt("return");case 9:if(w=m.filter((function(e){return 99===e.current})),!(p&&w.length>0)){e.next=13;break}return wx.showToast({icon:"none",title:w[0].errorText}),e.abrupt("return");case 13:if(!this.data.showCode||this.data.codeValue){e.next=16;break}return wx.showToast({icon:"none",title:"请输入验证码"}),e.abrupt("return");case 16:if(f){e.next=19;break}return wx.showToast({icon:"none",title:"请阅读并同意信息保护声明"}),e.abrupt("return");case 19:if(!this.data.showCode){e.next=31;break}return e.prev=20,e.next=23,(0,c.smsValidateCode)(b,this.data.codeValue);case 23:if(e.sent){e.next=27;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 27:e.next=31;break;case 29:e.prev=29,e.t0=e.catch(20);case 31:x={stageType:14,originType:r,activityType:o,appKey:getApp().globalData.inquiryAppKey,businessId:getApp().globalData.inquiryAppKeyId,isPrivate:0,allotSellerIdBatch:"",mobile:b,brandId:l.brandId,seriesId:l.seriesId,specId:l.specId,buyCityId:d.cityId,cityId:h.cityId,linkId:i},g.length>0?(x.isPrivate=1,x.allotSellerIdBatch=g.filter((function(e){return!e.__disabled})).map((function(e){return e.providerId})).join(","),x.annualIncome=(0,u.getCurrentByKey)(m,"annualIncome"),x.insurance=(0,u.getCurrentByKey)(m,"insurance"),x.buyTime=(0,u.getCurrentByKey)(m,"buyTime")):y.providerId&&(x.isPrivate=1,x.allotSellerIdBatch=y.providerId,x.downPay=y.downPayment,x.monthPay=y.monthlyPayment,x.repaymentPeriod=y.periods),this._inquiry(x);case 34:case"end":return e.stop()}}),t,this,[[20,29]])})));return function(e){return n.apply(this,arguments)}}(),300),_inquiry:function(n){var o=this;return t(e().mark((function t(){var s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=o.data.inquiryOptions,e.prev=1,e.next=4,r.default.postFinanceZhizu({data:n});case 4:if(0!==(u=e.sent).code||!u.data.length){e.next=12;break}i.default.put(i.default.InquPhone,n.mobile,-1),wx.showToast({icon:"none",title:"提交成功"}),o.setData({showCode:!1,checkXieyi:!1,inquiryOptions:s.map((function(e){return a(a({},e),{},{current:99})}))}),(0,c.clearCountDown)(o),e.next=13;break;case 12:throw u;case 13:e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),console.error("询价逻辑",e.t0);case 18:case"end":return e.stop()}}),t,null,[[1,15]])})))()},getCodeTap:function(){var e=this.data.submitPhone;if(""!=e){var t=s.default.regExpPhone(e);t?wx.showToast({icon:"none",title:t}):(0,c.smsSendCode)(this,{keyName:"codeTime",mobile:e})}else wx.showToast({icon:"none",title:"请输入手机号"})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/finance-popup/index.js'});require("tool-package/components/finance-popup/index.js");$gwx10_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_4 || [];
function gz$gwx10_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_4=true;
var x=['./tool-package/components/finance-qa/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/finance-qa/index.wxml'] = [$gwx10_XC_4, './tool-package/components/finance-qa/index.wxml'];else __wxAppCode__['tool-package/components/finance-qa/index.wxml'] = $gwx10_XC_4( './tool-package/components/finance-qa/index.wxml' );
	;__wxRoute = "tool-package/components/finance-qa/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/finance-qa/index.js";define("tool-package/components/finance-qa/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/defineProperty"),a=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{},data:{qaItems:[{hide:!1,q:"什么是1成首付产品?",a:"1成首付产品是融资租赁公司为用户提供的全新的汽车融资租赁金融方案，融资租赁是以用车为目的，由具备融资租赁特许资质的出租人为客户提供的一种金融融资服务。客户通过支付租金，到期支付尾款方式完成流程，租金和尾款含购车成本及合理费用。享受更低的首付租金、更灵活的月付租金。汽车之家聚合各大汽车融资租赁公司，为用户提供省时省力的一站式平台！"},{hide:!0,q:"为什么要选择1成首付产品?",a:"1成首付产品为客户提供了多样的选择空间，最低0首付租金，含购置税及首年保险，远远低于传统贷款30%首付的条件，且审核快速，门槛更低，让您轻松开新车。"},{hide:!0,q:"除了首付租金和月付，还有其他费用吗?",a:"费用除首付租金及月付外，不同融资租赁服务提供方可能有所不同。如有任何疑问，建议您在签署合同前，与商家确认并仔细核对全部费用明细，避免误解和不必要的纠纷。合同中未明确约定的费用，您有权拒绝缴纳。如有问题，您可以致电汽车之家客服电话400-897-3589。"},{hide:!0,q:"汽车的质量和经销商的完全一样吗?",a:"完全没有区别，同样享受汽车主机厂向自主购车客户提供的所有服务和承诺。"},{hide:!0,q:"融资租赁用车需要什么材料?",a:"您只需要提供有效期内的身份证、驾驶证及银行卡，并线上进行资格审核；以及平台要求的其他材料。"}]},methods:{lookQaClick:(0,a.default)((function(e){var a=e.currentTarget.dataset.index,i=this.data.qaItems;this.setData(t({},"qaItems[".concat(a,"].hide"),!i[a].hide))}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/finance-qa/index.js'});require("tool-package/components/finance-qa/index.js");$gwx10_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
function gz$gwx10_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_5=true;
var x=['./tool-package/components/finance-steps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/finance-steps/index.wxml'] = [$gwx10_XC_5, './tool-package/components/finance-steps/index.wxml'];else __wxAppCode__['tool-package/components/finance-steps/index.wxml'] = $gwx10_XC_5( './tool-package/components/finance-steps/index.wxml' );
	;__wxRoute = "tool-package/components/finance-steps/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/finance-steps/index.js";define("tool-package/components/finance-steps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/finance-steps/index.js'});require("tool-package/components/finance-steps/index.js");$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./tool-package/components/movecar-add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var oV=_n('movecar-tips')
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-add/index.wxml'] = [$gwx10_XC_6, './tool-package/components/movecar-add/index.wxml'];else __wxAppCode__['tool-package/components/movecar-add/index.wxml'] = $gwx10_XC_6( './tool-package/components/movecar-add/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-add/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-add/index.js";define("tool-package/components/movecar-add/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce.js")),i=u(require("../../../service/user.js")),n=u(require("../../../utils/util.js")),s=require("../../../utils/verify");function u(e){return e&&e.__esModule?e:{default:e}}var o="";function c(e){wx.showToast({icon:"none",title:e})}function h(e){for(var t="",a=e.split(""),r=e.length,i=0;i<r;i++){var n=a[i];i>2&&i<7&&(n="*"),t+=n}return t}Component({properties:{carNumber:{type:String,value:""},seriesInfo:Object,isLogin:{type:Boolean,value:!1},keyboardShow:Boolean},data:{checkIcsEnd:!1,isCodeBoxShow:!0,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,noPhoneInitStatus:!1},methods:{submitClick:(0,r.default)(a(t().mark((function e(){var a,r,u,o,h,d,l,b,f,m;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.getUser();case 2:if((a=e.sent)&&a.session){e.next=6;break}return i.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:if(this.manualHideKeyboard(),r=this.data,u=r.isCodeBoxShow,o=r.submitName,h=r.submitPhone,d=r.submitCode,l=r.seriesInfo,b=r.carNumber,f=n.default.regExpName(o),m=n.default.regExpPhone(h),!f&&!m){e.next=13;break}return c(f||m),e.abrupt("return");case 13:if(l){e.next=16;break}return c("请选择车型"),e.abrupt("return");case 16:if(!(b.length<7)){e.next=19;break}return c("请输入正确车牌号"),e.abrupt("return");case 19:if(!u){e.next=32;break}return e.prev=20,e.next=23,(0,s.smsValidateCodeV2)(h,d);case 23:if(e.sent){e.next=27;break}return c("验证码不正确"),e.abrupt("return");case 27:e.next=32;break;case 29:return e.prev=29,e.t0=e.catch(20),e.abrupt("return");case 32:this.triggerEvent("clickAdd",h);case 33:case"end":return e.stop()}}),e,this,[[20,29]])}))),300),focusClick:function(e){i.default.isLogin()?(o&&clearTimeout(o),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})):i.default.appLogin({statArgv:{source:0}})},blurClick:function(e){var t=this,a=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===a&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),o&&clearTimeout(o),o=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(o)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},cinSubmitInfo:function(t){var a=t.currentTarget.dataset.value,r=t.detail.value,i=r.trim();this.setData(e({},a,i)),"submitPhone"===a&&((0,s.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:h(r.trim())},(function(){})))},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;this.setData(e({},a,"")),"submitPhone"===a&&((0,s.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getCodeClick:(0,r.default)((function(){if(i.default.isLogin()){var e=this.data.submitPhone,t=n.default.regExpPhone(e);t?c(t):(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)}else i.default.appLogin({statArgv:{source:0}})}))}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-add/index.js'});require("tool-package/components/movecar-add/index.js");$gwx10_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
function gz$gwx10_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_7=true;
var x=['./tool-package/components/movecar-edit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_7_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-edit/index.wxml'] = [$gwx10_XC_7, './tool-package/components/movecar-edit/index.wxml'];else __wxAppCode__['tool-package/components/movecar-edit/index.wxml'] = $gwx10_XC_7( './tool-package/components/movecar-edit/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-edit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-edit/index.js";define("tool-package/components/movecar-edit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=o(require("../../../utils/debounce.js")),n=o(require("../../../utils/util.js")),i=o(require("../../../requests/request")),u=require("../../../utils/verify");function o(e){return e&&e.__esModule?e:{default:e}}var s="";function c(e){wx.showToast({icon:"none",title:e})}Component({properties:{userPhone:{type:String,value:"",observer:function(e){e&&this.setData({submitPhone:e})}},auth:String,infoId:Number,newEenergy:Boolean,seriesId:String,carNumber:String},data:{codeTimeCount:60,submitCode:"",submitPhone:"",popupShow:!1},methods:{cinSubmitInfo:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value.trim();this.setData(r({},t,a))},getCodeClick:(0,a.default)((function(){var e=this.data.submitPhone,t=n.default.regExpPhone(e);t?c(t):(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)})),handleSubmitBtn:function(){var r=this;return t(e().mark((function t(){var a,n,o,s,d,l,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data,n=a.infoId,o=a.auth,s=a.newEenergy,d=a.carNumber,l=a.seriesId,p=a.submitPhone,h=a.submitCode,getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_save_click"),!(d.length<7)){e.next=5;break}return c("请输入正确的车牌号"),e.abrupt("return");case 5:return e.next=7,(0,u.smsValidateCodeV2)(p,h);case 7:if(e.sent){e.next=11;break}return c("验证码不正确"),e.abrupt("return");case 11:return e.prev=11,e.next=14,i.default.movecarAddUser({data:{auth:o,phone:p,number_plate:d,series_id:l,info_id:n,new_energy:s}});case 14:if(0===e.sent.returncode){e.next=17;break}return e.abrupt("return");case 17:c("编辑成功"),setTimeout((function(){wx.redirectTo({url:"/tool-package/pages/mycode/index"})}),100),e.next=24;break;case 21:e.prev=21,e.t0=e.catch(11),console.error(e.t0);case 24:case"end":return e.stop()}}),t,null,[[11,21]])})))()},handleUnbindBtn:(0,a.default)(t(e().mark((function t(){var r,a,n,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data,a=r.userPhone,n=r.submitCode,o=r.auth,s=r.infoId,getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_cancel_sure_click"),e.next=4,(0,u.smsValidateCodeV2)(a,n);case 4:if(e.sent){e.next=8;break}return c("验证码不正确"),e.abrupt("return");case 8:return e.prev=8,e.next=11,i.default.removeCode({data:{auth:o,info_id:s}});case 11:if(0===e.sent.returncode){e.next=14;break}return e.abrupt("return");case 14:c("解绑成功"),wx.redirectTo({url:"/tool-package/pages/movecar-code/index?infoId=".concat(s)}),e.next=21;break;case 18:e.prev=18,e.t0=e.catch(8),console.error(e.t0);case 21:case"end":return e.stop()}}),t,this,[[8,18]])}))),300),focusClick:function(e){s&&clearTimeout(s),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)})},blurClick:function(){var e=this;s&&clearTimeout(s),s=setTimeout((function(){e.setData({focusStatusBottom:0}),clearTimeout(s)}),1e3)},handleOpenUnbindPop:function(){this.setData({popupShow:!0}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_cancel_click"),getApp().AH_STAT.Event.stat("evt","show","auto_mini_edit_move_car_page_cancel_show")},clickMask:function(){this.setData({popupShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-edit/index.js'});require("tool-package/components/movecar-edit/index.js");$gwx10_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_8 || [];
function gz$gwx10_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_8=true;
var x=['./tool-package/components/movecar-other/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_8_1()
var aZ=_n('movecar-tips')
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-other/index.wxml'] = [$gwx10_XC_8, './tool-package/components/movecar-other/index.wxml'];else __wxAppCode__['tool-package/components/movecar-other/index.wxml'] = $gwx10_XC_8( './tool-package/components/movecar-other/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-other/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-other/index.js";define("tool-package/components/movecar-other/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{pageHeight:Number},data:{isIphoneX:getApp().globalData.isIphoneX,windowHeight:getApp().globalData.windowHeight},lifetimes:{attached:function(){console.log(getApp().globalData.windowHeight,"======height")}},methods:{handleCall:function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_please_move_car_phone_click"),this.triggerEvent("call")}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-other/index.js'});require("tool-package/components/movecar-other/index.js");$gwx10_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_9 || [];
function gz$gwx10_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_9=true;
var x=['./tool-package/components/movecar-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-tips/index.wxml'] = [$gwx10_XC_9, './tool-package/components/movecar-tips/index.wxml'];else __wxAppCode__['tool-package/components/movecar-tips/index.wxml'] = $gwx10_XC_9( './tool-package/components/movecar-tips/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-tips/index.js";define("tool-package/components/movecar-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{tipsList:[{name:"高效触达",img:"https://z.autoimg.cn/miniprogram_service/wxapp/move-car/one.png",tips:"拨打电话一键触达"},{name:"隐私保护",img:"https://z.autoimg.cn/miniprogram_service/wxapp/move-car/two.png",tips:"电话加密保护隐私"},{name:"反复利用",img:"https://z.autoimg.cn/miniprogram_service/wxapp/move-car/three.png",tips:"可修改车牌及电话"}]},methods:{}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-tips/index.js'});require("tool-package/components/movecar-tips/index.js");$gwx10_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_10 || [];
function gz$gwx10_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpen']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_10=true;
var x=['./tool-package/components/oil-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_10_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/oil-ticket/index.wxml'] = [$gwx10_XC_10, './tool-package/components/oil-ticket/index.wxml'];else __wxAppCode__['tool-package/components/oil-ticket/index.wxml'] = $gwx10_XC_10( './tool-package/components/oil-ticket/index.wxml' );
	;__wxRoute = "tool-package/components/oil-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/oil-ticket/index.js";define("tool-package/components/oil-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{},data:{isOpen:!1},methods:{openDetail:(0,t.default)((function(){var e=this.data.isOpen;this.setData({isOpen:!e})}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/oil-ticket/index.js'});require("tool-package/components/oil-ticket/index.js");$gwx10_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_11 || [];
function gz$gwx10_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popShow']])
Z([3,'pop-layer'])
Z([[2,'!'],[[7],[3,'defineCont']]])
Z([[7],[3,'defineCont']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_11=true;
var x=['./tool-package/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_11_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
var h9=_n('slot')
_(f7,h9)
}
var c8=_v()
_(o6,c8)
if(_oz(z,3,e,s,gg)){c8.wxVkey=1
var o0=_n('slot')
_(c8,o0)
}
f7.wxXCkey=1
c8.wxXCkey=1
_(x5,o6)
}
x5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/popup/index.wxml'] = [$gwx10_XC_11, './tool-package/components/popup/index.wxml'];else __wxAppCode__['tool-package/components/popup/index.wxml'] = $gwx10_XC_11( './tool-package/components/popup/index.wxml' );
	;__wxRoute = "tool-package/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/popup/index.js";define("tool-package/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,value:"提示"},animation:{type:String,value:"animation-left"},defineCont:{type:Boolean,value:!1},show:{type:Boolean,value:!1,observer:function(t){this.setData({popShow:t})}},showborder:{type:Boolean,value:!0}},data:{popShow:!1},methods:{closePop:function(){this.setData({popShow:!1,ani:""}),this.triggerEvent("close")},openPop:function(){this.setData({popShow:!0,ani:this.data.animation})}},catchTouchMove:function(){return!1}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/popup/index.js'});require("tool-package/components/popup/index.js");$gwx10_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_12 || [];
function gz$gwx10_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showClearAll']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_12=true;
var x=['./tool-package/components/top-check-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_12_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/top-check-bar/index.wxml'] = [$gwx10_XC_12, './tool-package/components/top-check-bar/index.wxml'];else __wxAppCode__['tool-package/components/top-check-bar/index.wxml'] = $gwx10_XC_12( './tool-package/components/top-check-bar/index.wxml' );
	;__wxRoute = "tool-package/components/top-check-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/top-check-bar/index.js";define("tool-package/components/top-check-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{selectedFilter:{type:Array,value:[],observer:function(e){}},showClearAll:{type:Boolean,value:!0}},data:{},methods:{clearFilterItem:function(e){var t=e.currentTarget.dataset,r=t.item,l=t.sign;this.triggerEvent("clearItem",{item:r,sign:l})},clearAllItem:function(e){this.triggerEvent("clearAll")}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/top-check-bar/index.js'});require("tool-package/components/top-check-bar/index.js");$gwx10_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_13 || [];
function gz$gwx10_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z(z[0])
Z([3,'免费试驾'])
Z([3,'minimum__submit__cinsth'])
Z([[7],[3,'submit_name']])
Z([3,'minimum__submit__cin'])
Z([[2,'!'],[[7],[3,'show_pwd']]])
Z([[7],[3,'submit_phone']])
Z([[7],[3,'showCode']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'dealers']],[3,'length']]],[1,'selectDealer']])
Z([3,'minimum__submit__cin noborder'])
Z([3,'经销商'])
Z([[6],[[7],[3,'dealers']],[3,'length']])
Z([[10],[[7],[3,'prompt']]])
Z([3,'prompt'])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_13=true;
var x=['./tool-package/pages/appointment/index.wxml','/tmpl/prompt/prompt.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_13_1()
var aDB=e_[x[0]].i
var tEB=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,tEB)
var eFB=_n('view')
_rz(z,eFB,'class',4,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,5,e,s,gg)){bGB.wxVkey=1
}
var xIB=_n('view')
_rz(z,xIB,'class',6,e,s,gg)
var fKB=_n('safe-icon')
_rz(z,fKB,'isEncryp',7,e,s,gg)
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,8,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
_(eFB,xIB)
var oHB=_v()
_(eFB,oHB)
if(_oz(z,9,e,s,gg)){oHB.wxVkey=1
}
var cLB=_mz(z,'view',['bindtap',10,'class',1,'data-g',2],[],e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,13,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
_(eFB,cLB)
bGB.wxXCkey=1
oHB.wxXCkey=1
_(r,eFB)
_ai(aDB,x[1],e_,x[0],6,2)
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,15,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],7,14)
var aRB=_n('app-privacy-setting')
_rz(z,aRB,'id',16,e,s,gg)
_(r,aRB)
var tSB=_mz(z,'app-privacy-policy',['id',17,'zIndex',1],[],e,s,gg)
_(r,tSB)
aDB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/appointment/index.wxml'] = [$gwx10_XC_13, './tool-package/pages/appointment/index.wxml'];else __wxAppCode__['tool-package/pages/appointment/index.wxml'] = $gwx10_XC_13( './tool-package/pages/appointment/index.wxml' );
	;__wxRoute = "tool-package/pages/appointment/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/appointment/index.js";define("tool-package/pages/appointment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=p(require("../../../utils/cache/cacheutil.js")),s=p(require("../../../service/location.js")),r=p(require("../../../tmpl/prompt/prompt.js")),c=p(require("../../../requests/request.js")),o=p(require("../../../utils/util.js")),d=p(require("../../../service/user.js")),u=require("../../../utils/verify"),l=require("../../../service/getOrderCity");function p(e){return e&&e.__esModule?e:{default:e}}var h,f,g=getApp().globalData.navigationBarHeight,m="xs_wxapp_9999999999_WXQCZJXCXJRXJCXY_0000_6LzAHZdM";function y(e){for(var t="",a=e.split(""),i=e.length,n=0;n<i;n++){var s=a[n];n>2&&n<7&&(s="*"),t+=s}return t}Page({data:{background:"transparent",navigationBarHeight:g,city:{cityid:110100,name:""},locationCity:"北京市",latitude:0,longitude:0,submit_name:"",submit_phone:"",submit__msg:"确定预约",dealers:[],isGave:!1,checkIcsEnd:!1,selectDate:"",statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},recommandList:[],onLoad:(f=i(a().mark((function e(t){var i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().ah_stat().Event.stat("evt","pv","auto_mini_tools_appointment_pv",t),(i=this).data.options=t,i.data.seriesid=t.seriesid||0,i.data.specid=t.specid||0,this._isFirstLoad=!0,e.next=8,this.getLocationInfo();case 8:t.specid&&!isNaN(t.specid)?(i.getCardObj(),i.locagetArea(t.specid)):t.seriesid?this.getHotSpec(t.seriesid):this.getHotSeries(),this._isSubmit=!1,i.getSubmitInfo(),this.getStatementChecked();case 12:case"end":return e.stop()}}),e,this)}))),function(e){return f.apply(this,arguments)}),onReady:function(){},onShow:function(){var e=this;this.setData({submit__msg:"确定预约"});var a=!1,i=getCurrentPages(),n=i[i.length-1];n.data.selcity&&(this.setData({"city.cityid":n.data.selcity.id,"city.name":n.data.selcity.name,selcity:null},(function(){e.getOrderCityFn()})),a=!0),n.data.selspec?(this.data.specid=n.data.selspec.specid,this.getCardObj(n.data.selspec.specid),a=!0,n.data.selspec=""):n.data.selectedSpec&&(this.data.specid=n.data.selectedSpec.specid,this.getCardObj(n.data.selectedSpec.specid),a=!0,n.data.selectedSpec=""),a&&(this.getDealer2Inquiry(),a=!1);var s=this.data.selectDealerIds;s&&"object"===t(s)&&s.length>0&&(this.setData({dealers:s}),this.data.selectDealerIds=[]),this._isSubmit&&(this.getSubmitInfo(),this._isSubmit=!1),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:m,seriesid:this.data.seriesid||0,specid:this.data.specid||0})},onHide:function(){},onUnload:function(){},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.cardObj.whiteimg,title:"免费试驾",query:o.default.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){var e=this.data,t=e.seriesid,a=e.specid;return getApp().globalShareAction({title:"免费试驾",path:"/tool-package/pages/appointment/index?seresid=".concat(t,"&specid=").concat(a)})},getLocationInfo:function(){var e=this;return i(a().mark((function t(){var i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,s.default.getArea();case 3:i=t.sent,e.setData({"city.cityid":i.cityid,"city.name":i.cityname}),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),console.error(t.t0);case 10:case"end":return t.stop()}}),t,null,[[0,7]])})))()},getOrderCityFn:function(){var e=this;return i(a().mark((function t(){var i,n,s,r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.submit_phone,s=i.city.cityid,t.next=3,(0,l.onGetOrderCity)({submitPhone:n,cityid:s});case 3:if(r=t.sent){t.next=6;break}return t.abrupt("return");case 6:if(r.cityid!=e.data.city.cityid){t.next=8;break}return t.abrupt("return");case 8:e.setData({city:{cityid:r.cityid,name:r.cityname}},(function(){e.getDealer2Inquiry()}));case 9:case"end":return t.stop()}}),t)})))()},citychange:function(){this.locagetArea()},getHotSeries:function(){var e=this;return i(a().mark((function t(){var i,n,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i={data:{store:1,state:"0X000C"}},t.prev=1,t.next=4,c.default.getSeriesMenubySearch(i);case 4:0===(n=t.sent).returncode&&(s=n.result.seriesitems,e.getHotSpec(s[0].id)),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),t,null,[[1,8]])})))()},getHotSpec:function(e){var t=this;t.data.seriesid=e;var a={data:{seriesId:e}};c.default.getAttentionBySeries(a).then((function(e){t.data.specid=e.result.id,t.data.options.specid=e.result.id,t.getCardObj(),t.locagetArea(e.result.id)})).catch((function(e){console.warn(e)}))},getCardObj:function(e){var t=this,a={data:{specId:e||t.data.specid}};c.default.getSpecInfoquick(a).then((function(e){if(0==e.returncode){if(-1===[20,30].indexOf(e.result.specstate))throw e;t.setData({cardObj:e.result})}})).catch((function(e){console.warn(e)}))},getTipsInfo:function(){var e=this;c.default.getcityInfo({data:{}}).then((function(t){if(0==t.returncode){var a=t.result.list[0].city;e.setData({locationCity:a})}})).catch((function(e){console.warn(e)})),c.default.getSeriesTotalUv({data:{}}).then((function(t){if(1==t.status){var a=(t.data.totalUV/1e4).toFixed(0).toString()+"万+";e.setData({subTitle:a})}})).catch((function(e){console.warn(e)}))},locagetArea:function(e){var t=this,a=this;try{s.default.getArea().then((function(e){t.__unAuthorized=e.unauthorized;var i=!e.unauthorized||e.unauthorized&&e.isSelect;console.log("cityStatus",i),a.setData({latitude:e.latitude,longitude:e.longitude,"city.cityid":i?e.cityid:110100,"city.name":i?e.cityname:"北京"},(function(){a.getDealer2Inquiry()}))})).catch((function(e){}))}catch(e){}},getPriceRefer:function(e){var t=this,a={data:{cityId:t.data.city.cityid||110100,specId:e||t.data.specid}};c.default.getPriceRefer(a).then((function(e){if(1==e.status){var a=e.data;t.setData({"refer.priceCode":a.lastMonthDealPriceFormat||"","refer.dealerPrice":a.avgNewsPrice>0?(a.avgNewsPrice/1e4).toFixed(2):0})}})).catch((function(e){console.warn(e)}))},getDealer2Inquiry:function(){var e=this;return i(a().mark((function t(){var i,n,s,r,o,d,u,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.seriesid,s=i.specid,r=i.city.cityid,e.data.dealers=[],e.setData({dealers:[]}),t.prev=3,o={data:{seriesIds:n,specIds:s,cityId:r,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=7,c.default.getDealerListFromCluePlatform(o);case 7:if(1!==(d=t.sent).status||!d.data||!d.data.dealerList){t.next=15;break}if(0!==(u=d.data.dealerList).length){t.next=12;break}throw d;case 12:return l=u.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealers:l}),t.abrupt("return");case 15:throw d;case 18:t.prev=18,t.t0=t.catch(3),console.log("获取经销商信息",t.t0),e.setData({dealers:[]});case 22:case"end":return t.stop()}}),t,null,[[3,18]])})))()},getSubmitInfo:function(){var e=this,t=this;n.default.get("cachekey.InquName").then((function(e){t.setData({submit_name:e})})).catch((function(e){})),n.default.get("cachekey.InquPhone").then((function(e){t.setData({submit_phone:e,hidden_phone:y(e)},(function(){}))})).catch((function(e){n.default.get("cachekey.userphone").then((function(e){t.setData({submit_phone:e,hidden_phone:y(e)},(function(){}))})).catch((function(e){t.setData({show_pwd:!0,hidden_phone:""})}))})).finally(i(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getOrderCityFn();case 2:e.isNeedCheckPhone();case 3:case"end":return t.stop()}}),t)}))))},selectDealer:function(){var e=this.data,t=e.seriesid,a=e.specid,i=e.city,n=e.dealers;wx.navigateTo({url:"/publicPackage/pages/selectDealer/index?seriesid=".concat(t,"&specid=").concat(a,"&cityid=").concat(i.cityid,"&dealerIds=").concat(n.join(","))})},selectCity:function(){wx.navigateTo({url:"/view/city/index"})},selectSpec:function(){this.options.openfrom&&"welfare"===this.options.openfrom?wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?extentName=zaishou"}):wx.navigateTo({url:"/view/selectSpec/index?specid=".concat(this.data.specid,"&cityid=").concat(this.data.city.cityid,"&seriesid=").concat(this.data.seriesid)})},tipshow:function(e){var t=e.currentTarget.dataset.tipshow;this.setData({tipshow:t})},focusClick:function(e){this.data.show_pwd||this.setData({show_pwd:!0})},blurClick:function(e){11===e.detail.value.length&&this.data.show_pwd&&this.setData({show_pwd:!1})},cinSubmitInfo:function(t){var a=this,i=t.currentTarget.dataset.value,n=t.detail.value,s=n.includes("*")?this.data.submit_phone.toString().substring(0,n.length):n.trim();this.setData(e({},i,s)),"submit_phone"==i&&((0,u.clearCountDown)(this),this.setData({checkIcsEnd:!1,hidden_phone:y(n.trim())},(function(){11===s.length&&(a.isNeedCheckPhone(),a.getOrderCityFn())})))},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;this.setData(e({},a,"")),"submit_phone"==a&&(this.setData({checkIcsEnd:!1,show_pwd:!0,hidden_phone:""}),(0,u.clearCountDown)(this))},showPwd:function(t){var a=t.currentTarget.dataset,i=a.value,n=a.show;this.setData(e({},i,n))},bindDateChange:function(e){this.setData({selectDate:e.detail.value})},submitSiteInfo:(h=i(a().mark((function e(t){var i,s,r,l,p,h,f,g,y,v,b,w=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=(i=this).data,r=s.seriesid,l=s.specid,p=s.submit_name,h=s.submit_phone,s.cardObj,s.checkIcsEnd){e.next=5;break}return console.warn("风控未结束！！！"),e.abrupt("return");case 5:if(p=p.trim(),h=h.trim(),!(f=o.default.regExpName(p))){e.next=11;break}return i.showInfo(f),e.abrupt("return");case 11:if(!(g=o.default.regExpPhone(h))){e.next=15;break}return i.showInfo(g),e.abrupt("return");case 15:if(!i.data.showCode||i.data.codeValue){e.next=18;break}return i.showInfo("请输入验证码"),e.abrupt("return");case 18:if(i.data.statementChecked){e.next=21;break}return getApp().privacyPopup((function(){w.setData({statementChecked:!0}),w.submitSiteInfo(t)})),e.abrupt("return");case 21:if(!i.data.showCode){e.next=33;break}return e.prev=22,e.next=25,(0,u.smsValidateCodeV2)(h,i.data.codeValue);case 25:if(e.sent){e.next=29;break}return i.showInfo("验证码不正确"),e.abrupt("return");case 29:e.next=33;break;case 31:e.prev=31,e.t0=e.catch(22);case 33:return i.setData({submit__msg:"提交中..."}),n.default.put(n.default.InquName,i.data.submit_name,-1),n.default.put(n.default.InquPhone,i.data.submit_phone,-1),i._isSubmit=!0,y=i.data.options.linkid,v={data:{seriesid:r||0,specid:l,cityid:i.data.city.cityid,phoneNum:o.default.encode64(h.toString()),userName:p,linkid:y,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),checkzh:0,type:getApp().globalData.isQB?0:1,appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:d.default.getUser()?d.default.getUser().userid:0}},i.data.dealers.length&&(v.data.dealerId=i.data.dealers.join(",")),["xs_iOS_9999999999_PAHCZXCXSYQBGJYMACGZ_0000_1dQTJEjf","xs_iOS_9999999999_PAHCZXCXSYQBGJYMBYXJ_0000_t7HRF3Sr"].includes(v.data.linkid)&&(v.data.keyExt1=376,v.data.keyReleaseId=376),(b=getApp().inquiryPhoneEncrypted(h))&&(v.data.mobilePhoneEncrypted=b),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:y,seriesid:v.data.seriesid,specid:v.data.specid}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:m,seriesid:v.data.seriesid,specid:v.data.specid}),e.next=48,this.getPublicOrderSuccRecommand();case 48:c.default.selinquiryBySpecId(v).then((function(e){if(0==e.returncode){if(i.resetIcs(),n.default.put(n.default.LatelyInquirySeriesId,r,-1),!w.recommandList.length)return wx.showToast({icon:"success",title:"提交成功",duration:2e3}),void setTimeout((function(){wx.navigateBack()}),300);v.data.phoneNum=h,wx.navigateTo({url:"/car-package/pages/inquiry-success/index?".concat(o.default.queryString(v.data))})}})).catch((function(e){console.warn(e)}));case 49:case"end":return e.stop()}}),e,this,[[22,31]])}))),function(e){return h.apply(this,arguments)}),getPublicOrderSuccRecommand:function(){var e=this;return i(a().mark((function t(){var i,n,s,r,o,d;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.city.cityid,s=i.specid,r=i.submit_phone,t.prev=1,t.next=4,c.default.getPublicOrderSuccRecommand_new({data:{cityId:n,specId:s,phone:r}});case 4:o=t.sent,d=o.result.list||[],e.recommandList=d,t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),console.error(t.t0);case 12:case"end":return t.stop()}}),t,null,[[1,9]])})))()},toXinxi:function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})},handlePriClick:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})},showInfo:function(e,t,a){t=t||1e3,this.prompt({text:e,duration:t,level:a})},prompt:r.default,statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},isNeedCheckPhone:function(){var e=this;return i(a().mark((function t(){var i,n,s,r,c,o,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.seriesid,s=i.specid,r=i.city,c=i.submit_name,o=i.submit_phone,console.log(o),t.prev=2,t.next=5,(0,u.smsIcsCode)({source:"smallapp",memberId:d.default.getUser()?d.default.getUser().userid:0,seriesList:"".concat(n),specList:"".concat(s),userName:c,phone:o,cid:r.cityid});case 5:l=t.sent,e.setData({checkIcsEnd:!0,showCode:l}),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(2),console.error("校验",t.t0),e.setData({checkIcsEnd:!0,showCode:!0});case 13:case"end":return t.stop()}}),t,null,[[2,9]])})))()},getStatementChecked:function(){var e=this;return i(a().mark((function t(){var i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,u.getPrivacyConfig)(e.data.seriesid||0);case 3:i=t.sent,e.setData({statementChecked:i}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),t,null,[[0,7]])})))()},getCodeTap:function(){var e=this.data.submit_phone,t=o.default.regExpPhone(e);t?this.showInfo(t):(0,u.smsSendCodeV2)(this,{keyName:"codeTime",mobile:e})},resetIcs:function(){this.setData({showCode:!1,codeValue:"",checkIcsEnd:!1}),this.isNeedCheckPhone(),(0,u.clearCountDown)(this)}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/appointment/index.js'});require("tool-package/pages/appointment/index.js");$gwx10_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_14 || [];
function gz$gwx10_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toPageEditor'])
Z([3,'i-itembox'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'levelicon']])
Z([[7],[3,'showFollow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_14=true;
var x=['./tool-package/pages/author-following/follow-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_14_1()
var bUB=_mz(z,'view',['bindtap',0,'class',1,'data-item',1],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,4,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/author-following/follow-card/index.wxml'] = [$gwx10_XC_14, './tool-package/pages/author-following/follow-card/index.wxml'];else __wxAppCode__['tool-package/pages/author-following/follow-card/index.wxml'] = $gwx10_XC_14( './tool-package/pages/author-following/follow-card/index.wxml' );
	;__wxRoute = "tool-package/pages/author-following/follow-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/author-following/follow-card/index.js";define("tool-package/pages/author-following/follow-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../../../utils/debounce.js")),n=a(require("../../../../requests/request")),o=a(require("../../../../service/user")),i=require("../../../../service/follow.js");function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{item:{type:Object,observer:function(e){var t=this,r=o.default.getUser(),n=!0;r&&r.userid&&(n=r.userid!==parseInt(e.memberid)),(0,i.followQueryStatus)(e.memberid).then((function(e){t.setData({isFollow:e,showFollow:n})}))}}},data:{isAction:!1,showFollow:!0},methods:{handleFollow:function(){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))()},toPageEditor:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,o,i,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.currentTarget.dataset.item,o=n.authorid,i=n.memberid,a=n.identitytype){e.next=5;break}return e.next=4,this.getUserIdentityType(i);case 4:a=e.sent;case 5:wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(o||0,"&memberid=").concat(i,"&identitytype=").concat(a)}),this.backRefershStatus=!0;case 7:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),cancelFollowClick:(0,r.default)((function(e){var t=this;wx.showModal({title:"是否取消关注",success:function(r){r.confirm&&t.handleFollowInfo(e,2)}})}),300),confirmFollowClick:(0,r.default)((function(e){this.handleFollowInfo(e,1)}),300),handleFollowInfo:function(r,n){var o=this;return t(e().mark((function t(){var a,s,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.currentTarget.dataset,a.index,s=a.item,e.next=3,(0,i.followAction)(n,s.memberid);case 3:u=e.sent,o.setData({isFollow:u}),c={bizId:0,bizType:0,authorId:s.authorid,memberId:s.memberid,identityType:s.identitytype},1===n&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",c),2===n&&getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",c);case 8:case"end":return e.stop()}}),t)})))()},getUserIdentityType:function(r){return t(e().mark((function t(){var i,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=o.default.getUser(),e.next=4,n.default.getOrdinaryAuthor({data:{userid:r,fields:"NickName,HeadImage,fanscount,followcount",session:i?i.session:""}});case 4:if(0==(a=e.sent).returncode&&!a.result&&null!=a.result.IdentityType){e.next=7;break}throw a;case 7:return e.abrupt("return",a.result.IdentityType);case 10:return e.prev=10,e.t0=e.catch(0),console.log(e.t0),e.abrupt("return",0);case 14:case"end":return e.stop()}}),t,null,[[0,10]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/author-following/follow-card/index.js'});require("tool-package/pages/author-following/follow-card/index.js");$gwx10_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_15 || [];
function gz$gwx10_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'i-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_15=true;
var x=['./tool-package/pages/author-following/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_15_1()
var fYB=_mz(z,'page-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,fYB)
var cZB=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var c3B=_v()
_(cZB,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_n('follow-card')
_rz(z,b9B,'item',6,a6B,l5B,gg)
_(t7B,b9B)
return t7B
}
c3B.wxXCkey=4
_2z(z,4,o4B,e,s,gg,c3B,'item','index','index')
var h1B=_v()
_(cZB,h1B)
if(_oz(z,7,e,s,gg)){h1B.wxVkey=1
var o0B=_n('app-nodata')
_(h1B,o0B)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
var xAC=_mz(z,'app-load-more',['endText',9,'loadEnd',1],[],e,s,gg)
_(o2B,xAC)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
o2B.wxXCkey=1
o2B.wxXCkey=3
_(r,cZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/author-following/index.wxml'] = [$gwx10_XC_15, './tool-package/pages/author-following/index.wxml'];else __wxAppCode__['tool-package/pages/author-following/index.wxml'] = $gwx10_XC_15( './tool-package/pages/author-following/index.wxml' );
	;__wxRoute = "tool-package/pages/author-following/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/author-following/index.js";define("tool-package/pages/author-following/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../requests/request.js")),o=r(require("../../../service/user.js"));r(require("../../../config.js"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1,pageId:0,pageIndex:1,pageSize:10,pageList:[],pageLoading:!1,pageEnd:!1,sendType:""},onLoad:function(e){getApp().ah_stat().Page.init(),"fans"==e.sendType&&wx.setNavigationBarTitle({title:"Ta的粉丝"}),this.memberId=e.memberid,this.setData({sendType:e.sendType,memberId:e.memberid})},onReady:function(){},onShow:function(){this.data.pageEnd=!1,this.data.pageList=[],this.data.pageIndex=1,this.matchApiByType()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.matchApiByType(1)},matchApiByType:function(e){"follow"==this.data.sendType?this.getFollowList(e):this.getFansList(e)},getFollowList:function(){var r=arguments,i=this;return n(e().mark((function n(){var s,u,d,c,p,g,l,m,f,h,w,b,x,F,y,L;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=r.length>0&&void 0!==r[0]?r[0]:0,u=i.data,u.pageId,d=u.pageIndex,c=u.pageSize,p=u.pageList,g=u.pageLoading,l=u.pageEnd,!(s<2&&(l||g))){e.next=4;break}return e.abrupt("return");case 4:return 2===s&&(0,d=1,p=[]),i.setData({pageLoading:!0}),e.prev=6,m=o.default.getUser(),f={_appid:"user",auth:m?m.session:"",pageindex:d,pagesize:c,userId:i.data.memberId,fields:"fanscount,followcount"},console.log(f),e.next=12,a.default.getOthersFollowingList({data:f});case 12:if(h=e.sent,console.log(h),!h.returncode&&h.result){e.next=16;break}throw h;case 16:w=h.result,b=w.pageid,x=w.list,w.rowcount,console.log(x),F=(x||[]).map((function(e){return e.workscount=e.workscount||0,e.fanscount=e.fanscount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),{memberid:e.UserId,headimg:e.HeadImage,membername:e.Nickname,workscountFormat:e.FollowCount>1e4?"".concat((e.FollowCount/1e4).toFixed(1),"万"):e.FollowCount,fanscountFormat:e.FansCount>1e4?"".concat((e.FansCount/1e4).toFixed(1),"万"):e.FansCount}})),y=[].concat(t(p),t(F)),L=F.length<c,i.setData({pageId:b,pageIndex:L?d:d+1,pageList:y,pageEnd:L,pageLoading:!1,networkAwait:!1}),e.next=28;break;case 24:e.prev=24,e.t0=e.catch(6),console.error(e.t0),i.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===s});case 28:return e.prev=28,2===s&&wx.stopPullDownRefresh(),e.finish(28);case 31:case"end":return e.stop()}}),n,null,[[6,24,28,31]])})))()},getFansList:function(r){var i=this;return n(e().mark((function n(){var s,u,d,c,p,g,l,m,f,h,w,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=i.data,u=s.pageIndex,d=s.pageSize,c=s.pageList,p=s.pageLoading,g=s.pageEnd,!(r<2&&(g||p))){e.next=3;break}return e.abrupt("return");case 3:return 2===r&&(pageId=0,u=1,c=[]),i.setData({pageLoading:!0}),e.prev=5,l=o.default.getUser(),m={userId:i.data.memberId,fields:"fansCount,followCount",pagesize:d,pageindex:u,otherUid:l?l.userid:""},e.next=10,a.default.getUserFansList({data:m});case 10:if(!(f=e.sent).returncode&&f.result){e.next=13;break}throw f;case 13:h=f.result.list,w=(h||[]).map((function(e){return e.workscount=e.FollowCount||0,e.fanscount=e.FansCount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),{memberid:e.userId,headimg:e.headImage,membername:e.nickname,workscountFormat:e.followCount>1e4?"".concat((e.followCount/1e4).toFixed(1),"万"):e.followCount,fanscountFormat:e.fansCount>1e4?"".concat((e.fansCount/1e4).toFixed(1),"万"):e.fansCount}})),b=[].concat(t(c),t(w)),i.setData({pageIndex:w.length<d?u:u+1,pageList:b,pageEnd:w.length<d,pageLoading:!1,networkAwait:!1}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(5),console.log(e.t0),i.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===r});case 23:return e.prev=23,2===r&&wx.stopPullDownRefresh(),e.finish(23);case 26:case"end":return e.stop()}}),n,null,[[5,19,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/author-following/index.js'});require("tool-package/pages/author-following/index.js");$gwx10_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_16 || [];
function gz$gwx10_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,''])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'iplocation_container'])
Z([[6],[[7],[3,'userIpInfo']],[3,'title']])
Z([3,'user_info'])
Z([[6],[[7],[3,'userIpInfo']],[3,'operatingsub']])
Z([[6],[[7],[3,'userIpInfo']],[3,'companyaddress']])
Z([[6],[[7],[3,'userIpInfo']],[3,'contentcategory']])
Z([[6],[[7],[3,'userIpInfo']],[3,'socialcode']])
Z([[6],[[7],[3,'userIpInfo']],[3,'contactdetails']])
Z([[6],[[7],[3,'userIpInfo']],[3,'provinceName']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_16=true;
var x=['./tool-package/pages/author-iplocation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_16_1()
var fCC=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,fCC)
var cDC=_mz(z,'app-loading',['bind:reload',5,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,cDC)
var hEC=_n('view')
_rz(z,hEC,'class',8,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,9,e,s,gg)){oFC.wxVkey=1
}
var cGC=_n('view')
_rz(z,cGC,'class',10,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,11,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,12,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,13,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(cGC,tKC)
if(_oz(z,14,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(cGC,eLC)
if(_oz(z,15,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(cGC,bMC)
if(_oz(z,16,e,s,gg)){bMC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
_(hEC,cGC)
oFC.wxXCkey=1
_(r,hEC)
var oNC=_n('app-privacy-setting')
_rz(z,oNC,'id',17,e,s,gg)
_(r,oNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/author-iplocation/index.wxml'] = [$gwx10_XC_16, './tool-package/pages/author-iplocation/index.wxml'];else __wxAppCode__['tool-package/pages/author-iplocation/index.wxml'] = $gwx10_XC_16( './tool-package/pages/author-iplocation/index.wxml' );
	;__wxRoute = "tool-package/pages/author-iplocation/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/author-iplocation/index.js";define("tool-package/pages/author-iplocation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../requests/request.js"))&&e.__esModule?e:{default:e};Page({data:{userIpInfo:null,networkAwait:!0,networkFailed:!1},onLoad:function(e){var n=this;return t(r().mark((function t(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.hideShareMenu(),r.next=3,n.onGetGcwayInfo(e.userid);case 3:n.options=e;case 4:case"end":return r.stop()}}),t)})))()},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},t(r().mark((function t(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.onGetGcwayInfo(e.options.userid);case 2:case"end":return r.stop()}}),t)}))))},onGetGcwayInfo:function(e){var a=this;return t(r().mark((function t(){var u;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,n.default.getGcwayInfo({data:{userid:e,_appid:"lightapp"}});case 3:if(0===(u=r.sent).returncode){r.next=6;break}throw u;case 6:if(!u.result.provinceName){r.next=10;break}u.result.provinceName=u.result.provinceName.replace(/市|省/g,""),r.next=13;break;case 10:return r.next=12,a.getIdentityType(e);case 12:u.result.provinceName=r.sent;case 13:a.setData({userIpInfo:u.result,networkAwait:!1,networkFailed:!1}),r.next=20;break;case 16:r.prev=16,r.t0=r.catch(0),console.error(r.t0),a.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return r.stop()}}),t,null,[[0,16]])})))()},getIdentityType:function(e){return t(r().mark((function t(){var a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,n.default.getOriginalEditoAuthorUserInfo({data:{userid:e,fields:"fanscount"}});case 3:if(0===(a=r.sent).returncode){r.next=6;break}return r.abrupt("return",null);case 6:return r.abrupt("return",a.result.ProvinceName);case 9:return r.prev=9,r.t0=r.catch(0),console.error(r.t0),r.abrupt("return",null);case 13:case"end":return r.stop()}}),t,null,[[0,9]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/author-iplocation/index.js'});require("tool-package/pages/author-iplocation/index.js");$gwx10_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_17 || [];
function gz$gwx10_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'参与拼团立享优惠'])
Z([3,'container'])
Z([[2,'>'],[[6],[[7],[3,'specInfo']],[3,'discountsPrice']],[1,0]])
Z([3,'inquiry__form'])
Z([3,'inquiry__option'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'noPhoneInitStatus']])
Z([[7],[3,'isCodeBoxShow']])
Z([[7],[3,'checkboxItems']])
Z([3,'index'])
Z([3,'inquiry__option2 switch-box'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'index']]],[[7],[3,'isShowTips']]])
Z([[7],[3,'isShowTips']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'index']]],[[6],[[7],[3,'activeresult']],[3,'subtitle']]])
Z([3,'checkboxTap'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'#0099FF'])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'inquirySuccess']],[[6],[[7],[3,'recommandList']],[3,'length']]])
Z([3,'inquiryResult'])
Z([[7],[3,'keyExt1']])
Z([[7],[3,'financeLinkId']])
Z([[7],[3,'recommandList']])
Z([[7],[3,'specId']])
Z([[7],[3,'submitName']])
Z([[7],[3,'submitPhone']])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_17=true;
var x=['./tool-package/pages/collage-legal-right/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_17_1()
var fQC=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,fQC)
var cRC=_n('view')
_rz(z,cRC,'class',3,e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,4,e,s,gg)){hSC.wxVkey=1
}
var oTC=_n('view')
_rz(z,oTC,'class',5,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',6,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,7,e,s,gg)){lWC.wxVkey=1
var tYC=_n('safe-icon')
_rz(z,tYC,'isEncryp',8,e,s,gg)
_(lWC,tYC)
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,9,e,s,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
lWC.wxXCkey=3
aXC.wxXCkey=1
_(oTC,oVC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,10,e,s,gg)){cUC.wxVkey=1
}
var eZC=_v()
_(oTC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_n('view')
_rz(z,c6C,'class',13,x3C,o2C,gg)
var h7C=_n('view')
var o8C=_v()
_(h7C,o8C)
if(_oz(z,14,x3C,o2C,gg)){o8C.wxVkey=1
var o0C=_v()
_(o8C,o0C)
if(_oz(z,15,x3C,o2C,gg)){o0C.wxVkey=1
var lAD=_v()
_(o0C,lAD)
if(_oz(z,16,x3C,o2C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
}
o0C.wxXCkey=1
}
var c9C=_v()
_(h7C,c9C)
if(_oz(z,17,x3C,o2C,gg)){c9C.wxVkey=1
}
o8C.wxXCkey=1
c9C.wxXCkey=1
_(c6C,h7C)
var aBD=_mz(z,'auto-switch',['bind:check',18,'checked',1,'checkedcolor',2,'data-index',3],[],x3C,o2C,gg)
_(c6C,aBD)
_(o4C,c6C)
return o4C
}
eZC.wxXCkey=4
_2z(z,11,b1C,e,s,gg,eZC,'item','index','index')
cUC.wxXCkey=1
_(cRC,oTC)
hSC.wxXCkey=1
_(r,cRC)
var oPC=_v()
_(r,oPC)
if(_oz(z,22,e,s,gg)){oPC.wxVkey=1
var tCD=_mz(z,'inquiry-result',['id',23,'keyExt1',1,'linkId',2,'recommandList',3,'specid',4,'submitName',5,'submitPhone',6],[],e,s,gg)
_(oPC,tCD)
}
var eDD=_n('app-privacy-setting')
_rz(z,eDD,'id',30,e,s,gg)
_(r,eDD)
var bED=_mz(z,'app-privacy-policy',['id',31,'zIndex',1],[],e,s,gg)
_(r,bED)
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/collage-legal-right/index.wxml'] = [$gwx10_XC_17, './tool-package/pages/collage-legal-right/index.wxml'];else __wxAppCode__['tool-package/pages/collage-legal-right/index.wxml'] = $gwx10_XC_17( './tool-package/pages/collage-legal-right/index.wxml' );
	;__wxRoute = "tool-package/pages/collage-legal-right/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/collage-legal-right/index.js";define("tool-package/pages/collage-legal-right/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=h(require("../../../requests/request.js")),i=h(require("../../../utils/cache/cacheutil.js")),s=h(require("../../../service/location.js")),c=h(require("../../../utils/debounce.js")),o=h(require("../../../service/getWxPhone")),u=h(require("../../../service/user.js")),d=h(require("../../../utils/util.js")),p=require("../../../service/getOrderCity"),l=require("../../../utils/verify");function h(e){return e&&e.__esModule?e:{default:e}}var f,y="",m="4|127|1837|0|205629|304763";function v(e){wx.showToast({icon:"none",title:e})}function g(e){for(var t="",n=e.split(""),a=e.length,r=0;r<a;r++){var i=n[r];r>2&&r<7&&(i="*"),t+=i}return t}Page({data:{linkId:"4|127|1447|15776|205628|304762",financeLinkId:m,inquirySuccess:!1,specInfo:{},cityInfo:{},submitName:"客户",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,isCodeBoxShow:!1,checkIcsEnd:!1,isReadPolicyChecked:!1,isShowPhone:!1,noPhoneInitStatus:!1,isShowTips:!1,checkboxItems:[{title:"以旧换新",value:"1",checked:!1,maintitle:"旧车置换 享高价回收旧车服务",subtitle:"平均回收价格高于市场10%"},{title:"金融分期",value:"2",checked:!1,maintitle:"分期购车享更多优惠"}],selectedSpec:null,selspec:null,recommandList:[]},onLoad:(f=a(n().mark((function e(t){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.options=t,getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_page_show",t),this.getDefaultBaseData(),e.next=5,this.getHotSeries();case 5:return e.next=7,this.getHotSpecIdBySeries();case 7:this.getSpecInfo(),this.getSwitchDefaultStatus();case 9:case"end":return e.stop()}}),e,this)}))),function(e){return f.apply(this,arguments)}),onReady:function(){},onShow:function(){var e=this;getApp().AH_STAT.Event.stat("evt","pv","collage_legal_right_pv",this.options);var t=this.data,n=t.selectedSpec,a=t.selcity;n&&n.specid&&this.setData({specId:n.specid},(function(){e.getSpecInfo()})),a&&a.id?this.setData({cityInfo:{cityId:a.id,cityName:a.name}},(function(){e.getSpecInfo(),e.onGetExchangeOld2New(),e.getOrderCityFn()})):this.getOrderCityFn()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/tool-package/pages/collage-legal-right/index"})},getHotSeries:function(){var e=this;return a(n().mark((function t(){var a,i,s,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={data:{store:1,state:"0X000C"}},t.prev=1,t.next=4,r.default.getSeriesMenubySearch(a);case 4:0===(i=t.sent).returncode&&(s=i.result.seriesitems,c=Math.floor(Math.random()*s.length),e.data.seriesId=s[c].id,e.setData({seriesId:s[c].id})),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:return t.prev=10,getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:e.data.linkId,specid:e.data.specId||0,seriesid:e.data.seriesId||0}),t.finish(10);case 13:case"end":return t.stop()}}),t,null,[[1,8,10,13]])})))()},getHotSpecIdBySeries:function(){var e=this;return a(n().mark((function t(){var a,i,s,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.seriesId,i={data:{seriesId:a}},t.prev=2,t.next=5,r.default.getAttentionBySeries(i);case 5:0===(s=t.sent).returncode&&(c=s.result.id,e.data.specId=c,e.setData({specId:c})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.log(t.t0);case 12:case"end":return t.stop()}}),t,null,[[2,9]])})))()},getSpecInfo:function(){var e=this;return a(n().mark((function t(){var a,i,s,c,o,u,d,p,l,h,f,y,m,v,g;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.specId,s=a.cityInfo.cityId,t.prev=1,t.next=4,r.default.getSpecInfoquick({data:{cityid:s||110100,specId:i}});case 4:if(c=t.sent,console.log(c),!c.returncode){t.next=8;break}throw c;case 8:o=c.result,u=o.seriesid,d=o.series,p=o.specid,l=o.specname,h=o.spceprice,f=o.minNewsPrice,y=o.Differenceprice,m=o.seriesinfo.transparentphone,v="",v="暂无报价"!=h?1e4*parseFloat(h):0,g=Math.floor(100*parseFloat(y))/100,g=parseInt(1e4*g),e.setData({seriesId:u,specId:p,specInfo:{seriesId:u,seriesName:d,specId:p,specName:l,specImg:m,specPrice:v,minNewsPrice:f,discountsPrice:g}}),t.next=19;break;case 16:t.prev=16,t.t0=t.catch(1),console.error("获取车型信息",t.t0);case 19:case"end":return t.stop()}}),t,null,[[1,16]])})))()},getLocationInfo:function(){var e=this;return a(n().mark((function t(){var a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,s.default.getArea();case 3:a=t.sent,e.data.cityInfo.cityId=a.cityid,e.data.cityInfo.cityName=a.cityname,e.setData({cityInfo:{cityId:a.cityid,cityName:a.cityname}}),t.next=15;break;case 9:t.prev=9,t.t0=t.catch(0),console.log(t.t0),e.data.cityInfo.cityId=110100,e.data.cityInfo.cityName="北京",e.setData({cityInfo:{cityId:110100,cityName:"北京"}});case 15:return t.prev=15,t.next=18,e.getOrderCityFn();case 18:return t.finish(15);case 19:case"end":return t.stop()}}),t,null,[[0,9,15,19]])})))()},getOrderCityFn:function(){var e=this;return a(n().mark((function t(){var a,r,i,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.submitPhone,i=a.cityInfo.cityId,t.next=3,(0,p.onGetOrderCity)({submitPhone:r,cityid:i});case 3:if(s=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.data.cityInfo.cityId=s.cityid,e.data.cityInfo.cityName=s.cityname,e.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}},(function(){e.onGetExchangeOld2New()}));case 9:case"end":return t.stop()}}),t)})))()},getDefaultBaseData:function(){var e=arguments,t=this;return a(n().mark((function a(){var r,s,c,u,d;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return r=e.length>0&&void 0!==e[0]&&e[0],n.prev=1,n.next=4,i.default.get(i.default.USERINFOKEY);case 4:if(!(s=n.sent)){n.next=9;break}c=s.nickname,n.next=12;break;case 9:return n.next=11,i.default.get(i.default.InquName);case 11:c=n.sent;case 12:t.setData({submitName:c}),n.next=18;break;case 15:n.prev=15,n.t0=n.catch(1),console.error(n.t0);case 18:return n.prev=18,n.next=21,i.default.get(i.default.InquPhone);case 21:u=n.sent,t.data.submitPhone=u,t.setData({submitPhone:u,hiddenPhone:g(u),isShowPhone:!1,noPhoneInitStatus:!1},(function(){t.isNeedCheckPhone(r)})),n.next=41;break;case 26:return n.prev=26,n.t1=n.catch(18),n.prev=28,o.default.init(),n.next=32,i.default.get(i.default.USERPHONE);case 32:d=n.sent,t.data.submitPhone=d,t.setData({submitPhone:d,hiddenPhone:g(d),isShowPhone:!1,noPhoneInitStatus:!1},(function(){t.isNeedCheckPhone(r)})),n.next=41;break;case 37:n.prev=37,n.t2=n.catch(28),t.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 41:t.getLocationInfo();case 42:case"end":return n.stop()}}),a,null,[[1,15],[18,26],[28,37]])})))()},getPhoneNumberClick:function(e){console.log("event",e),e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return a(n().mark((function r(){var i;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,o.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:i=r.sent,t.setData({submitPhone:i,hiddenPhone:g(i),isShowPhone:!1,submitCode:""},a(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getOrderCityFn();case 2:return e.next=4,t.isNeedCheckPhone();case 4:if(!e.sent){e.next=7;break}throw"需要校验手机号";case 7:case"end":return e.stop()}}),e)})))),r.next=10;break;case 7:r.prev=7,r.t0=r.catch(0),console.error(r.t0);case 10:return r.prev=10,t.setData({noPhoneInitStatus:!1}),r.finish(10);case 13:case"end":return r.stop()}}),r,null,[[0,7,10,13]])})))()},cinSubmitInfo:function(e){var n=this,a=e.currentTarget.dataset.value,r=e.detail.value,i=r.trim();this.setData(t({},a,i)),"submitPhone"===a&&((0,l.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:g(r.trim())},(function(){11===i.length&&(n.isNeedCheckPhone(),n.getOrderCityFn())})))},clearSubmitInfo:function(e){var n=e.currentTarget.dataset.value;this.setData(t({},n,"")),"submitPhone"===n&&((0,l.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},focusClick:function(e){y&&clearTimeout(y),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=this,n=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===n&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),y&&clearTimeout(y),y=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(y)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},getCodeClick:(0,c.default)((function(){var e=this.data.submitPhone,t=d.default.regExpPhone(e);t?v(t):(0,l.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)})),isNeedCheckPhone:function(){var e=arguments,t=this;return a(n().mark((function a(){var r,i,s,c,o,d,p,h,f;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return r=e.length>0&&void 0!==e[0]&&e[0],i=t.data,s=i.seriesId,c=i.specId,o=i.cityInfo,d=i.submitName,p=i.submitPhone,h=!0,f=!0,n.prev=4,n.next=7,(0,l.smsIcsCode)({source:"smallapp",memberId:u.default.getUser()?u.default.getUser().userid:0,seriesList:"".concat(s),specList:"".concat(c),userName:d,phone:p,cid:o.cityId});case 7:f=n.sent,t.setData({isCodeBoxShow:f,checkIcsEnd:!0},(function(){r&&!f&&t.submitClick()})),h=f,n.next=16;break;case 12:n.prev=12,n.t0=n.catch(4),console.error("校验",n.t0),t.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 16:return n.abrupt("return",h);case 17:case"end":return n.stop()}}),a,null,[[4,12]])})))()},getSwitchDefaultStatus:function(){var e=this;return a(n().mark((function t(){var a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return t.prev=3,t.next=6,(0,l.getPrivacyConfig)(e.data.seriesId||0);case 6:a=t.sent,e.setData({isReadPolicyChecked:a}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.error(t.t0);case 13:case"end":return t.stop()}}),t,null,[[3,10]])})))()},getDealers:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=a(n().mark((function t(a,i){var s,c,o,u,d,p,l,h;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.data,c=s.seriesId,o=s.specId,u=s.cityInfo,t.prev=1,d={data:{seriesIds:c,specIds:o,cityId:u.cityId,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=5,r.default.getDealerListFromCluePlatform(d);case 5:if(1!==(p=t.sent).status||!p.data){t.next=14;break}if(0!==(l=(l=p.data.dealerList)||[]).length){t.next=11;break}throw p;case 11:return h=l.filter((function(e,t){return t<3})).map((function(e){return e.id})),a(h),t.abrupt("return");case 14:throw p;case 17:t.prev=17,t.t0=t.catch(1),console.log("获取经销商信息",t.t0),a([]);case 21:case"end":return t.stop()}}),t,null,[[1,17]])})));return function(e,n){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()},onGetExchangeOld2New:function(){var e=this;return a(n().mark((function t(){var a,i,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.cityInfo,t.prev=1,t.next=4,r.default.getIsOpenC2BByCid({data:{appid:10,cid:a.cityId}});case 4:if(i=t.sent,s=i.activeresult,0===i.returncode){t.next=9;break}return t.abrupt("return");case 9:e.setData({activeresult:s}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(1),console.error(t.t0);case 15:case"end":return t.stop()}}),t,null,[[1,12]])})))()},handleShowTips:function(){this.setData({isShowTips:!this.data.isShowTips})},checkboxTap:(0,c.default)((function(e){var t=e.currentTarget.dataset.index,n=this.data.checkboxItems;n[t].checked=!n[t].checked,this.setData({checkboxItems:n})}),100),checkSwitchTap:(0,c.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),selectSpec:(0,c.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?extentName=zaishouyushou"})})),selectCity:(0,c.default)((function(){wx.navigateTo({url:"/view/city/index"})})),yinsiTap:(0,c.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,c.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),getPublicOrderSuccRecommand:function(){var t=this;return a(n().mark((function a(){var i,s,c,o,u,d;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=t.data,s=i.cityInfo.cityId,c=i.specId,o=i.submitPhone,n.prev=1,n.next=4,r.default.getPublicOrderSuccRecommand_new({data:{cityId:s,specId:c,phone:o}});case 4:u=n.sent,d=(d=u.result.list||[]).map((function(t){var n=(t.PriceOff/1e4).toFixed(2),a=String(n).replace(/\d(?=\.)/,"*");return e(e({},t),{},{price:"".concat((t.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((t.MinOriginalPrice/1e4).toFixed(2),"万"),PriceOff:a,__linkid:"xs_wxapp_9999999999_WXQCZJJSBDDDDCGYLB_0000_kQWMIkKP"})})),t.setData({recommandList:d.splice(0,3)}),n.next=13;break;case 10:n.prev=10,n.t0=n.catch(1),console.error(n.t0);case 13:case"end":return n.stop()}}),a,null,[[1,10]])})))()},submitClick:(0,c.default)(a(n().mark((function t(){var a,r,s,c,o,p,h,f,y,m,g,x,k,b,I,w,P,S=this;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.manualHideKeyboard(),a=this.data,r=a.isCodeBoxShow,s=a.isReadPolicyChecked,c=a.linkId,o=a.seriesId,p=a.specId,h=a.cityInfo.cityId,f=a.submitName,y=a.submitPhone,m=a.submitCode,g=a.keyExt1,x=a.checkboxItems,!(k=d.default.regExpPhone(y))){t.next=6;break}return v(k),t.abrupt("return");case 6:if(s){t.next=9;break}return getApp().privacyPopup((function(){S.setData({isReadPolicyChecked:!0}),S.submitClick()})),t.abrupt("return");case 9:if(!r){t.next=22;break}return t.prev=10,t.next=13,(0,l.smsValidateCodeV2)(y,m);case 13:if(t.sent){t.next=17;break}return v("验证码不正确"),t.abrupt("return");case 17:t.next=22;break;case 19:t.prev=19,t.t0=t.catch(10),console.error(t.t0);case 22:return getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:o,specid:p,linkid:c}),i.default.put(i.default.InquName,f,-1),i.default.put(i.default.InquPhone,y,-1),b=getApp().inquiryKeyExt7(),I={seriesid:o,specid:p,cityid:h,linkid:c,keyext:b,keyExt4:getApp().inquiryKeyExt4(),userName:f,phoneNum:d.default.encode64(y),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:u.default.getUser()?u.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:x[0].checked?1:0},(w=getApp().inquiryPhoneEncrypted(y))&&(I.mobilePhoneEncrypted=w),g&&(I.keyExt1=g,I.keyReleaseId=g),t.next=32,this.getDealers();case 32:P=t.sent,I.dealerId=P.join(",");try{["xs_wxapp_9999999999_CXDBXJAN_0000_S7Cptibh","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs"].includes(I.linkid)&&(I.keyext=getApp().inquiryKeyExt7(e(e({},JSON.parse(I.keyext)),{},{auto_open_from:"autohome_spec"}))),["xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg"].includes(I.linkid)&&(I.keyext=getApp().inquiryKeyExt7(e(e({},JSON.parse(I.keyext)),{},{auto_open_from:"autohome_series"})))}catch(e){console.log(e)}d.default.recordInquiryedSeriesId(I.seriesid),console.log(I),this.submitFunc(I,y),x[1].checked&&this.inquiryFinanceLoad(b),i.default.put(i.default.LatelyInquirySeriesId,o,-1);case 40:case"end":return t.stop()}}),t,this,[[10,19]])}))),300),submitFunc:function(e){var t=this;return a(n().mark((function a(){return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,n.next=3,r.default.selinquiryBySpecId({data:e});case 3:if(0!==n.sent.returncode){n.next=16;break}return wx.showToast({icon:"success",title:"提交成功",duration:1e3}),n.next=8,t.submitNewCarInquiryDealer(e.dealerId);case 8:return n.next=10,t.getPublicOrderSuccRecommand();case 10:if(t.data.recommandList.length){n.next=12;break}return n.abrupt("return");case 12:t.setData({inquirySuccess:!0}),t.selectComponent("#inquiryResult").showClick({specid:e.specid,seriesid:e.seriesid,cityid:e.cityid}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:m,specid:e.specid,seriesid:e.seriesid});case 16:n.next=21;break;case 18:n.prev=18,n.t0=n.catch(0),console.error("线索上报",n.t0);case 21:return n.prev=21,(0,l.clearCountDown)(t),n.finish(21);case 24:case"end":return n.stop()}}),a,null,[[0,18,21,24]])})))()},inquiryFinanceLoad:function(e){var t=this;return a(n().mark((function a(){var i,s,c,o,p,l,h,f,y;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=t.data,s=i.seriesId,c=i.specId,o=i.cityInfo.cityId,i.linkId,p=i.submitName,l=i.submitPhone,n.prev=1,h={data:{seriesid:s,specid:c,cityid:o,linkid:m,keyext:e,userName:p,phoneNum:d.default.encode64(l),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:u.default.getUser()?u.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt4:getApp().inquiryKeyExt4(),keyExt1:3846599,keyReleaseId:3846599,keyTypeId:5}},(f=getApp().inquiryPhoneEncrypted(l))&&(h.data.mobilePhoneEncrypted=f),n.next=7,r.default.selinquiryBySpecId(h);case 7:if(0!==(y=n.sent).returncode){n.next=10;break}return n.abrupt("return");case 10:throw y;case 13:n.prev=13,n.t0=n.catch(1),console.error("提交金融线索",n.t0);case 16:case"end":return n.stop()}}),a,null,[[1,13]])})))()},submitNewCarInquiryDealer:function(e){var t=this;return a(n().mark((function a(){var i,s;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=t.data.specId,e){n.next=3;break}return n.abrupt("return");case 3:return s={data:{specId:i,dealerIds:e,openId:getApp().globalData.openid}},n.prev=4,n.next=7,r.default.newCarInquiryDealer(s);case 7:n.next=12;break;case 9:n.prev=9,n.t0=n.catch(4),console.log(n.t0);case 12:case"end":return n.stop()}}),a,null,[[4,9]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/collage-legal-right/index.js'});require("tool-package/pages/collage-legal-right/index.js");$gwx10_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_18 || [];
function gz$gwx10_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z(z[0])
Z([[7],[3,'isCheckBoxShow']])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[2,'&&'],[[7],[3,'isCodeBoxShow']],[[7],[3,'isCheckBoxShow']]])
Z(z[2])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_18=true;
var x=['./tool-package/pages/collage-legal-right/inquiry-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_18_1()
var xGD=_v()
_(r,xGD)
if(_oz(z,0,e,s,gg)){xGD.wxVkey=1
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
var oLD=_v()
_(fID,oLD)
if(_oz(z,3,e,s,gg)){oLD.wxVkey=1
var cMD=_n('safe-icon')
_rz(z,cMD,'isEncryp',4,e,s,gg)
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,5,e,s,gg)){cJD.wxVkey=1
}
var hKD=_v()
_(xGD,hKD)
if(_oz(z,6,e,s,gg)){hKD.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
hKD.wxXCkey=1
}
var oND=_n('app-privacy-setting')
_rz(z,oND,'id',7,e,s,gg)
_(r,oND)
xGD.wxXCkey=1
xGD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/collage-legal-right/inquiry-result/index.wxml'] = [$gwx10_XC_18, './tool-package/pages/collage-legal-right/inquiry-result/index.wxml'];else __wxAppCode__['tool-package/pages/collage-legal-right/inquiry-result/index.wxml'] = $gwx10_XC_18( './tool-package/pages/collage-legal-right/inquiry-result/index.wxml' );
	;__wxRoute = "tool-package/pages/collage-legal-right/inquiry-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/collage-legal-right/inquiry-result/index.js";define("tool-package/pages/collage-legal-right/inquiry-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../../../requests/request.js")),i=(d(require("../../../../config.js")),d(require("../../../../utils/util.js"))),r=d(require("../../../../service/user.js")),s=d(require("../../../../utils/debounce.js")),c=require("../../../../service/getOrderCity"),o=d(require("../../../../utils/cache/cacheutil.js")),u=require("../../../../utils/verify");function d(e){return e&&e.__esModule?e:{default:e}}var h="",l="";function p(e){wx.showToast({icon:"none",title:e})}function f(e){for(var t="",a=e.split(""),n=e.length,i=0;i<n;i++){var r=a[i];i>2&&i<7&&(r="*"),t+=r}return t}Component({properties:{closeOnClickOverlay:{type:Boolean,value:!0},safeArea:{type:Boolean,value:!0},zIndex:{type:Number,value:2e3},scrollPage:{type:Boolean,value:!1},cityid:{type:Number},specid:{type:Number},submitPhone:{type:String,observer:function(e){this.setData({submitPhone:e,hiddenPhone:f(e)})}},keyExt1:{type:Object,value:{}},submitName:{type:String,value:""},recommandList:{type:Object,value:[],observer:function(e){var t=[];e.map((function(e){t.push(e.SpecId)})),this.getRecommandWhite(e,t)}},linkId:{type:String,value:""}},data:{renderShow:!1,contentShow:!1,tabbarHeight:0,linkid:"",seriesid:0,hiddenPhone:"",submitPhone:"",isCodeBoxShow:!1,isReadPolicyChecked:!1,codeTimeCount:60,isCheckBoxShow:!1,cityInfo:"",submitCode:"",checkIcsEnd:!1},pageLifetimes:{show:function(){if(this.data.contentShow){var e=this.data,t=e.cityInfo,a=e.specId,n=getCurrentPages(),i=n[n.length-1],r=i.data,s=r.selspec,c=r.selectedSpec,o=r.customSelSpec,u=r.customSelectSpec;!a&&s?(this.getSpecData(s.specid,t.cityId),i.data.selspec=""):o&&u?(this.getSpecData(u.specid,t.cityId),i.data.customSelectSpec=""):c&&c&&(this.getSpecData(c.specid,t.cityId),i.data.selectedSpec="")}}},methods:{showClick:function(e){var t=this;if(console.log("-----options",e),this.onLoadFunction(e),h&&clearTimeout(h),h=setTimeout((function(){clearTimeout(h),t.setData({renderShow:!0},(function(){console.log(t.data.renderShow);var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300),this.data.scrollPage){var a=getCurrentPages();a[a.length-1].setData({pageDisableScrollY:!0})}},hideClick:function(e){var t=this;if(e&&e.currentTarget.dataset){var a=e.currentTarget.dataset.name;if(this.data.closeOnClickOverlay&&a&&"pallet"===a)return void console.log("页面禁止点击蒙层关闭")}if(this.setData({contentShow:!1},(function(){var e=setTimeout((function(){t.setData({renderShow:!1}),clearTimeout(e)}),200)})),this.data.scrollPage){var n=getCurrentPages();n[n.length-1].setData({pageDisableScrollY:!1})}},onLoadFunction:function(e){var t=this,a=wx.getSystemInfoSync(),n=a.screenHeight-a.windowHeight;this.setData({tabbarHeight:n,cityid:e.cityid,specid:e.specid,seriesid:e.seriesid,codeTimeCount:60,submitCode:"",isCheckBoxShow:!1},(function(){t.getSwitchDefaultStatus()}))},getRecommandWhite:function(e,i){var r=this;return a(t().mark((function a(){var s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,s=i.join(","),t.next=4,n.default.getPublicOrderSuccRecommandNewWhite({data:{specIds:s}});case 4:c=t.sent,e.forEach((function(e){c.result.specitems.forEach((function(t){e.SpecId===t.id&&(e.SpecImage=t.picpath||t.seriespicpath),e.checked=!1}))})),r.setData({recommandList:e}),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(0),r.setData({recommandList:[]}),console.log("猜你喜欢-白色底图",t.t0);case 13:case"end":return t.stop()}}),a,null,[[0,9]])})))()},changeRecommand:function(e){var t=this;console.log("event",e);var a=e.currentTarget.dataset,n=a.item,r=a.index,s=this.data,c=s.recommandList,o=s.submitPhone;if(c[r].checked=!n.checked,this.setData({recommandList:c}),c.find((function(e){return!0===e.checked}))){if(this.data.isCheckBoxShow)return;this.setData({isCheckBoxShow:!0,checkIcsEnd:!1,isReadPolicyChecked:!1},(function(){t.getSwitchDefaultStatus(),i.default.regExpPhone(o)?console.log("手机号不正确，不进行校验"):t.isNeedCheckPhone()}))}else this.manualHideKeyboard(),this.setData({isCheckBoxShow:!1})},focusClick:function(e){l&&clearTimeout(l),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=this,a=e.currentTarget.dataset.value,n=e.detail.value;"submitPhone"===a&&11===n.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),l&&clearTimeout(l),l=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(l)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},cinSubmitInfo:function(t){var a=this,n=t.currentTarget.dataset.value,i=t.detail.value,r=i.includes("*")?this.data.submitPhone.toString().substring(0,i.length):i.trim();this.setData(e({},n,r)),"submitPhone"===n&&((0,u.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:f(i.trim())},(function(){11===r.length&&(a.isNeedCheckPhone(),a.getOrderCityFn())})))},getOrderCityFn:function(){var e=this;return a(t().mark((function a(){var n,i,r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.submitPhone,r=n.cityInfo.cityId,t.next=3,(0,c.onGetOrderCity)({submitPhone:i,cityid:r});case 3:if(s=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}},(function(){e.onGetExchangeOld2New()}));case 7:case"end":return t.stop()}}),a)})))()},onGetExchangeOld2New:function(){var e=this;return a(t().mark((function a(){var i,r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data.cityInfo,t.prev=1,t.next=4,n.default.getIsOpenC2BByCid({data:{appid:10,cid:i.cityId}});case 4:if(r=t.sent,s=r.activeresult,0===r.returncode){t.next=9;break}return t.abrupt("return");case 9:e.setData({activeresult:s}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(1),console.error(t.t0);case 15:case"end":return t.stop()}}),a,null,[[1,12]])})))()},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;this.setData(e({},a,"")),"submitPhone"===a&&((0,u.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:"",isShowPhone:!0}))},getCodeClick:(0,s.default)((function(){var e=this.data.submitPhone,t=i.default.regExpPhone(e);t?p(t):(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)})),submitClick:(0,s.default)(a(t().mark((function e(){var a,n,s,c,d,h,l,f,m,g,b,v,y,k,w;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.manualHideKeyboard(),a=getApp().inquiryKeyExt4(),n=getApp().inquiryKeyExt7(),s=this.data,c=s.cityid,d=s.submitName,h=s.recommandList,l=s.submitPhone,f=s.linkId,m=s.isReadPolicyChecked,g=s.isCodeBoxShow,b=s.submitCode,v=[],h.filter((function(e){return e.checked})).length){e.next=9;break}return wx.showToast({title:"请选择对比的车型",icon:"none",mask:!1}),e.abrupt("return");case 9:if(!(y=i.default.regExpPhone(l))){e.next=13;break}return p(y),e.abrupt("return");case 13:if(m){e.next=16;break}return p("请勾选《汽车之家隐私政策-询价功能》"),e.abrupt("return");case 16:if(!g){e.next=29;break}return e.prev=17,e.next=20,(0,u.smsValidateCodeV2)(l,b);case 20:if(e.sent){e.next=24;break}return p("验证码不正确"),e.abrupt("return");case 24:e.next=29;break;case 26:e.prev=26,e.t0=e.catch(17),console.error(e.t0);case 29:h.forEach((function(e){e.checked&&v.push({seriesid:e.SeriesId,dealerid:e.DealerId,specid:e.SpecId})})),o.default.put(o.default.InquName,d,-1),o.default.put(o.default.InquPhone,l,-1),k={seriesid:0,specid:0,cityid:c,linkid:f,keyext:n,keyExt4:a,userName:d,phoneNum:i.default.encode64(l),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:r.default.getUser()?r.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,dealerId:"",dealspecs:JSON.stringify(v)},(w=getApp().inquiryPhoneEncrypted(l))&&(k.mobilePhoneEncrypted=w),this.submitFunc(k);case 36:case"end":return e.stop()}}),e,this,[[17,26]])}))),300),submitFunc:function(e){var i=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.selinquiryBySpecId({data:e});case 3:if(0!==(r=t.sent).returncode){t.next=8;break}return i.hideClick(),wx.showToast({title:"报名成功，请等待来电报价",icon:"none",mask:!1}),t.abrupt("return");case 8:throw r;case 11:t.prev=11,t.t0=t.catch(0),console.error("线索上报",t.t0);case 14:case"end":return t.stop()}}),a,null,[[0,11]])})))()},getSwitchDefaultStatus:function(){var e=this;return a(t().mark((function a(){var n,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=2;break}return t.abrupt("return");case 2:return n=e.data.seriesid,t.prev=3,t.next=6,(0,u.getPrivacyConfig)(n);case 6:i=t.sent,e.setData({isReadPolicyChecked:i}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.error(t.t0);case 13:case"end":return t.stop()}}),a,null,[[3,10]])})))()},yinsiTap:(0,s.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,s.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,s.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,n=this;return a(t().mark((function a(){var i,s,c,o,d,h,l,p,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.length>0&&void 0!==e[0]&&e[0],s=n.data,c=s.seriesid,o=s.specid,d=s.cityInfo,h=s.submitName,l=s.submitPhone,p=!0,f=!0,t.prev=4,t.next=7,(0,u.smsIcsCode)({source:"smallapp",memberId:r.default.getUser()?r.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(o),userName:h,phone:l,cid:d.cityId});case 7:f=t.sent,n.setData({isCodeBoxShow:f,checkIcsEnd:!0},(function(){i&&!f&&n.submitClick()})),p=f,t.next=16;break;case 12:t.prev=12,t.t0=t.catch(4),console.error("校验",t.t0),n.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 16:return t.abrupt("return",p);case 17:case"end":return t.stop()}}),a,null,[[4,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/collage-legal-right/inquiry-result/index.js'});require("tool-package/pages/collage-legal-right/inquiry-result/index.js");$gwx10_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_19 || [];
function gz$gwx10_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_19=true;
var x=['./tool-package/pages/collage-legal-right/safe-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_19_1()
var aPD=_v()
_(r,aPD)
if(_oz(z,0,e,s,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/collage-legal-right/safe-icon/index.wxml'] = [$gwx10_XC_19, './tool-package/pages/collage-legal-right/safe-icon/index.wxml'];else __wxAppCode__['tool-package/pages/collage-legal-right/safe-icon/index.wxml'] = $gwx10_XC_19( './tool-package/pages/collage-legal-right/safe-icon/index.wxml' );
	;__wxRoute = "tool-package/pages/collage-legal-right/safe-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/collage-legal-right/safe-icon/index.js";define("tool-package/pages/collage-legal-right/safe-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isEncryp:{type:Boolean,value:!1},tipTxt:{type:String,value:"手机号已加密处理"}},data:{show:!1},methods:{handleTipClick:function(){this.setData({show:!this.data.show})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/collage-legal-right/safe-icon/index.js'});require("tool-package/pages/collage-legal-right/safe-icon/index.js");$gwx10_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_20 || [];
function gz$gwx10_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_20=true;
var x=['./tool-package/pages/editor/components/live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/editor/components/live/index.wxml'] = [$gwx10_XC_20, './tool-package/pages/editor/components/live/index.wxml'];else __wxAppCode__['tool-package/pages/editor/components/live/index.wxml'] = $gwx10_XC_20( './tool-package/pages/editor/components/live/index.wxml' );
	;__wxRoute = "tool-package/pages/editor/components/live/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/editor/components/live/index.js";define("tool-package/pages/editor/components/live/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../utils/liveSourceidData");Component({properties:{itemData:{type:Object}},data:{},methods:{clickItem:function(t){var a=t.currentTarget.dataset.item.id,i=e.sourceids.my_guanzhu_live_zhubo;(0,e.applyEvt)("click",{sourceid:i,roomber:a}),wx.navigateTo({url:"/tool-package/pages/live-room/index?objectid=".concat(a,"&sourceid=").concat(i)})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/editor/components/live/index.js'});require("tool-package/pages/editor/components/live/index.js");$gwx10_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_21 || [];
function gz$gwx10_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([3,'editor'])
Z([3,'editor__info'])
Z([1,false])
Z([3,'operate'])
Z(z[3])
Z(z[3])
Z([[7],[3,'memberInfo']])
Z([3,'authors'])
Z([1,true])
Z([[2,'!'],[[7],[3,'pageEmpty']]])
Z([[7],[3,'dynamicsList']])
Z([3,'index'])
Z([3,'clickDynamics'])
Z([3,'dynamic__item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'from']])
Z([3,'暂无动态'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_21=true;
var x=['./tool-package/pages/editor/components/ordinary-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_21_1()
var bSD=_n('view')
_rz(z,bSD,'class',0,e,s,gg)
var xUD=_n('view')
_rz(z,xUD,'class',1,e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'class',2,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,3,e,s,gg)){fWD.wxVkey=1
}
var cXD=_n('view')
_rz(z,cXD,'class',4,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,5,e,s,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(cXD,oZD)
if(_oz(z,6,e,s,gg)){oZD.wxVkey=1
}
hYD.wxXCkey=1
oZD.wxXCkey=1
_(oVD,cXD)
fWD.wxXCkey=1
_(xUD,oVD)
var c1D=_mz(z,'article-author',['noExt',-1,'noHead',-1,'memberInfo',7,'theme',1,'unfollow',2],[],e,s,gg)
_(xUD,c1D)
_(bSD,xUD)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,10,e,s,gg)){oTD.wxVkey=1
var o2D=_v()
_(oTD,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_mz(z,'view',['bindtap',13,'class',1,'data-item',2],[],t5D,a4D,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,16,t5D,a4D,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
_(e6D,o8D)
return e6D
}
o2D.wxXCkey=2
_2z(z,11,l3D,e,s,gg,o2D,'item','index','index')
}
else{oTD.wxVkey=2
var o0D=_n('list-empty')
_rz(z,o0D,'text',17,e,s,gg)
_(oTD,o0D)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
_(r,bSD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/editor/components/ordinary-author/index.wxml'] = [$gwx10_XC_21, './tool-package/pages/editor/components/ordinary-author/index.wxml'];else __wxAppCode__['tool-package/pages/editor/components/ordinary-author/index.wxml'] = $gwx10_XC_21( './tool-package/pages/editor/components/ordinary-author/index.wxml' );
	;__wxRoute = "tool-package/pages/editor/components/ordinary-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/editor/components/ordinary-author/index.js";define("tool-package/pages/editor/components/ordinary-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../requests/request")),a=s(require("../../../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}function i(e){return e.filter((function(e){return"321"==e.contentType})).map((function(e){var t=e.content;return{id:t.id,type:e.contentType,date:t.publishTime.substr(0,10).replace(/-/g,"."),content:t.content.text,images:t.content.imgs[0],from:t.contentFrom}}))}Component({properties:{authorInfo:{type:Object,observer:function(e,t){e.memberId&&this.getUserDynamicsInfo()}},memberInfo:Object},data:{pageIndex:1,pageSize:50,pageCount:1,pageEnd:!1,pageEmpty:!1,dynamicsList:[]},methods:{getUserDynamicsInfo:function(s){var o=this;return n(e().mark((function n(){var s,u,c,p,d,g,l,m,f,b,y,h,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=o.data,u=s.authorInfo.memberId,c=s.dynamicsList,p=s.pageIndex,d=s.pageSize,g=s.pageCount,!s.pageEnd){e.next=3;break}return e.abrupt("return");case 3:return l=a.default.getUser(),e.prev=4,m={userId:u,reqUserId:l?l.userid:"",pageIndex:p,pageSize:d,pageCount:g},e.next=8,r.default.getOrdinaryDynamics({data:m});case 8:if(!(f=e.sent).returncode&&f.result.list&&f.result.list.length){e.next=11;break}throw f.message;case 11:b=f.result.list,y=i(b),h=[].concat(t(c),t(y)),I=b.length<d,o.setData({dynamicsList:h,pageIndex:I?p:p+1,pageEnd:I,pageEmpty:0==h.length}),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(4),console.log(e.t0),o.setData({dynamicsList:c,pageIndex:p,pageEnd:!0,pageEmpty:!0});case 22:case"end":return e.stop()}}),n,null,[[4,18]])})))()},jumpFollowing:function(e){var t=e.currentTarget.dataset.type,n=a.default.getUser();"follow"!=t||n?wx.navigateTo({url:"/tool-package/pages/author-following/index?memberid=".concat(this.data.authorInfo.memberId,"&sendType=").concat(t)}):a.default.appLogin({statArgv:{source:0}})},clickDynamics:function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/package/pages/topic-detail/index?id=".concat(t.id)})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/editor/components/ordinary-author/index.js'});require("tool-package/pages/editor/components/ordinary-author/index.js");$gwx10_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_22 || [];
function gz$gwx10_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_22=true;
var x=['./tool-package/pages/editor/components/small-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/editor/components/small-video/index.wxml'] = [$gwx10_XC_22, './tool-package/pages/editor/components/small-video/index.wxml'];else __wxAppCode__['tool-package/pages/editor/components/small-video/index.wxml'] = $gwx10_XC_22( './tool-package/pages/editor/components/small-video/index.wxml' );
	;__wxRoute = "tool-package/pages/editor/components/small-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/editor/components/small-video/index.js";define("tool-package/pages/editor/components/small-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../../utils/debounce.js")),t=i(require("../../../../../utils/util.js"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{list:{type:Array},itemData:{type:Object}},data:{},methods:{clickItem:(0,e.default)((function(e){var i=e.currentTarget.dataset.item,a=t.default.setQueryParam({objectid:i.videoid,videoids:i.videoids});wx.navigateTo({url:"/detailpackage/pages/little-video/index".concat(a)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/editor/components/small-video/index.js'});require("tool-package/pages/editor/components/small-video/index.js");$gwx10_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_23 || [];
function gz$gwx10_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'customNavHeightClick'])
Z([3,'car'])
Z(z[0])
Z([1,false])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'memberInfo']])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page__content'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'identityType']],[1,0]],[[7],[3,'memberInfo']]])
Z([[7],[3,'authorInfo']])
Z([3,'authorDynamics'])
Z(z[9])
Z([3,'editor'])
Z([3,'editor__info'])
Z([[6],[[7],[3,'authorInfo']],[3,'auth']])
Z([[2,'&&'],[[6],[[7],[3,'authorInfo']],[3,'fansCount']],[[6],[[7],[3,'authorInfo']],[3,'worksCount']]])
Z([[7],[3,'jointParams']])
Z(z[9])
Z([3,'authors'])
Z(z[20])
Z([[6],[[7],[3,'authorInfo']],[3,'userglory']])
Z([[6],[[7],[3,'authorInfo']],[3,'sign']])
Z([[7],[3,'current']])
Z([3,'clickTab'])
Z([3,'#111E36'])
Z([[7],[3,'tabList']])
Z(z[5])
Z([3,'main__content'])
Z([3,'tab__main'])
Z([[2,'!='],[[7],[3,'current']],[1,'all']])
Z([[6],[[7],[3,'allList']],[3,'list']])
Z([3,'index'])
Z([3,'articleItemClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'little'])
Z(z[40])
Z([[7],[3,'joint']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'allList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'allList']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[2,'||'],[[6],[[7],[3,'allList']],[3,'pageEnd']],[[6],[[7],[3,'allList']],[3,'loading']]])
Z([[6],[[7],[3,'allList']],[3,'pageEnd']])
Z(z[34])
Z([[2,'!='],[[7],[3,'current']],[1,'article']])
Z([[6],[[7],[3,'articleList']],[3,'list']])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[40])
Z(z[43])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'articleList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'articleList']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'暂无内容'])
Z([[2,'||'],[[6],[[7],[3,'articleList']],[3,'pageEnd']],[[6],[[7],[3,'articleList']],[3,'loading']]])
Z([[6],[[7],[3,'articleList']],[3,'pageEnd']])
Z(z[34])
Z([[2,'!='],[[7],[3,'current']],[1,'video']])
Z([[6],[[7],[3,'videoList']],[3,'list']])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[40])
Z(z[43])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'videoList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'videoList']],[3,'list']],[3,'length']],[1,0]]])
Z(z[45])
Z([[2,'||'],[[6],[[7],[3,'videoList']],[3,'pageEnd']],[[6],[[7],[3,'videoList']],[3,'loading']]])
Z([[6],[[7],[3,'videoList']],[3,'pageEnd']])
Z(z[34])
Z([[2,'!='],[[7],[3,'current']],[1,'chedan']])
Z([[6],[[7],[3,'chedanList']],[3,'list']])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[40])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'chedanList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'chedanList']],[3,'list']],[3,'length']],[1,0]]])
Z(z[59])
Z([[2,'||'],[[6],[[7],[3,'chedanList']],[3,'pageEnd']],[[6],[[7],[3,'chedanList']],[3,'loading']]])
Z([[6],[[7],[3,'chedanList']],[3,'pageEnd']])
Z(z[34])
Z([[2,'!='],[[7],[3,'current']],[1,'instructions']])
Z([[6],[[7],[3,'instructionsList']],[3,'list']])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[40])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'instructionsList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'instructionsList']],[3,'list']],[3,'length']],[1,0]]])
Z(z[59])
Z([[2,'||'],[[6],[[7],[3,'instructionsList']],[3,'pageEnd']],[[6],[[7],[3,'instructionsList']],[3,'loading']]])
Z([[6],[[7],[3,'instructionsList']],[3,'pageEnd']])
Z([3,'tab__main video__main'])
Z([[2,'!='],[[7],[3,'current']],[1,'smallvideo']])
Z([[6],[[7],[3,'smailVideoList']],[3,'list']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'smailVideoList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'smailVideoList']],[3,'list']],[3,'length']],[1,0]]])
Z(z[59])
Z([[2,'||'],[[6],[[7],[3,'smailVideoList']],[3,'pageEnd']],[[6],[[7],[3,'smailVideoList']],[3,'loading']]])
Z([[6],[[7],[3,'smailVideoList']],[3,'pageEnd']])
Z([3,'tab__main tab__main__live'])
Z(z[40])
Z([[2,'!='],[[7],[3,'current']],[1,'live']])
Z([[6],[[7],[3,'liveList']],[3,'list']])
Z(z[37])
Z([3,'chejiahao__editor__live--ob'])
Z(z[40])
Z(z[40])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'liveList']],[3,'loading']]],[[2,'=='],[[6],[[6],[[7],[3,'liveList']],[3,'list']],[3,'length']],[1,0]]])
Z(z[59])
Z([[2,'||'],[[6],[[7],[3,'liveList']],[3,'pageEnd']],[[6],[[7],[3,'liveList']],[3,'loading']]])
Z([[6],[[7],[3,'liveList']],[3,'pageEnd']])
Z([3,'userInfoClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_23=true;
var x=['./tool-package/pages/editor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_23_1()
var hCE=_mz(z,'app-navigation',['back',0,'background',1,'bind:custom',1,'from',2,'home',3,'share',4],[],e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,6,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'view',['class',7,'slot',1],[],e,s,gg)
var oFE=_mz(z,'article-author',['nav',-1,'unfollow',-1,'memberInfo',9],[],e,s,gg)
_(cEE,oFE)
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
_(r,hCE)
var lGE=_mz(z,'pageLoading',['bind:reload',10,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,lGE)
var aHE=_n('view')
_rz(z,aHE,'class',13,e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,14,e,s,gg)){tIE.wxVkey=1
var eJE=_mz(z,'ordinary-author',['authorInfo',15,'id',1,'memberInfo',2],[],e,s,gg)
_(tIE,eJE)
}
else{tIE.wxVkey=2
var bKE=_n('view')
_rz(z,bKE,'class',18,e,s,gg)
var fOE=_n('view')
_rz(z,fOE,'class',19,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,20,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,21,e,s,gg)){hQE.wxVkey=1
}
cPE.wxXCkey=1
hQE.wxXCkey=1
_(bKE,fOE)
var oRE=_mz(z,'article-author',['noExt',-1,'noHead',-1,'unfollow',-1,'jointParams',22,'memberInfo',1,'theme',2],[],e,s,gg)
_(bKE,oRE)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,25,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,26,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(bKE,oNE)
if(_oz(z,27,e,s,gg)){oNE.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
_(tIE,bKE)
var cSE=_mz(z,'app-tab-list',['slide',-1,'activeTab',28,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(tIE,cSE)
var oTE=_n('view')
_rz(z,oTE,'id',33,e,s,gg)
var lUE=_mz(z,'view',['class',34,'hidden',1],[],e,s,gg)
var tWE=_v()
_(lUE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_mz(z,'list-card',['bindtap',38,'data-index',1,'data-item',2,'imgSize',3,'itemdata',4,'joint',5],[],oZE,bYE,gg)
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=4
_2z(z,36,eXE,e,s,gg,tWE,'item','index','index')
var aVE=_v()
_(lUE,aVE)
if(_oz(z,44,e,s,gg)){aVE.wxVkey=1
var c4E=_n('app-nodata')
_rz(z,c4E,'text',45,e,s,gg)
_(aVE,c4E)
}
else if(_oz(z,46,e,s,gg)){aVE.wxVkey=2
var h5E=_n('app-load-more')
_rz(z,h5E,'loadEnd',47,e,s,gg)
_(aVE,h5E)
}
aVE.wxXCkey=1
aVE.wxXCkey=3
aVE.wxXCkey=3
_(oTE,lUE)
var o6E=_mz(z,'view',['class',48,'hidden',1],[],e,s,gg)
var o8E=_v()
_(o6E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_mz(z,'list-card',['bindtap',52,'data-index',1,'data-item',2,'imgSize',3,'itemdata',4,'joint',5],[],tAF,a0E,gg)
_(eBF,oDF)
return eBF
}
o8E.wxXCkey=4
_2z(z,50,l9E,e,s,gg,o8E,'item','index','index')
var c7E=_v()
_(o6E,c7E)
if(_oz(z,58,e,s,gg)){c7E.wxVkey=1
var xEF=_n('app-nodata')
_rz(z,xEF,'text',59,e,s,gg)
_(c7E,xEF)
}
else if(_oz(z,60,e,s,gg)){c7E.wxVkey=2
var oFF=_n('app-load-more')
_rz(z,oFF,'loadEnd',61,e,s,gg)
_(c7E,oFF)
}
c7E.wxXCkey=1
c7E.wxXCkey=3
c7E.wxXCkey=3
_(oTE,o6E)
var fGF=_mz(z,'view',['class',62,'hidden',1],[],e,s,gg)
var hIF=_v()
_(fGF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_mz(z,'list-card',['bindtap',66,'data-index',1,'data-item',2,'imgSize',3,'itemdata',4,'joint',5],[],oLF,cKF,gg)
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=4
_2z(z,64,oJF,e,s,gg,hIF,'item','index','index')
var cHF=_v()
_(fGF,cHF)
if(_oz(z,72,e,s,gg)){cHF.wxVkey=1
var ePF=_n('app-nodata')
_rz(z,ePF,'text',73,e,s,gg)
_(cHF,ePF)
}
else if(_oz(z,74,e,s,gg)){cHF.wxVkey=2
var bQF=_n('app-load-more')
_rz(z,bQF,'loadEnd',75,e,s,gg)
_(cHF,bQF)
}
cHF.wxXCkey=1
cHF.wxXCkey=3
cHF.wxXCkey=3
_(oTE,fGF)
var oRF=_mz(z,'view',['class',76,'hidden',1],[],e,s,gg)
var oTF=_v()
_(oRF,oTF)
var fUF=function(hWF,cVF,oXF,gg){
var oZF=_mz(z,'list-card',['bindtap',80,'data-index',1,'data-item',2,'imgSize',3,'itemdata',4],[],hWF,cVF,gg)
_(oXF,oZF)
return oXF
}
oTF.wxXCkey=4
_2z(z,78,fUF,e,s,gg,oTF,'item','index','index')
var xSF=_v()
_(oRF,xSF)
if(_oz(z,85,e,s,gg)){xSF.wxVkey=1
var l1F=_n('app-nodata')
_rz(z,l1F,'text',86,e,s,gg)
_(xSF,l1F)
}
else if(_oz(z,87,e,s,gg)){xSF.wxVkey=2
var a2F=_n('app-load-more')
_rz(z,a2F,'loadEnd',88,e,s,gg)
_(xSF,a2F)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
xSF.wxXCkey=3
_(oTE,oRF)
var t3F=_mz(z,'view',['class',89,'hidden',1],[],e,s,gg)
var b5F=_v()
_(t3F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_mz(z,'list-card',['bindtap',93,'data-index',1,'data-item',2,'imgSize',3,'itemdata',4],[],o8F,x7F,gg)
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=4
_2z(z,91,o6F,e,s,gg,b5F,'item','index','index')
var e4F=_v()
_(t3F,e4F)
if(_oz(z,98,e,s,gg)){e4F.wxVkey=1
var oBG=_n('app-nodata')
_rz(z,oBG,'text',99,e,s,gg)
_(e4F,oBG)
}
else if(_oz(z,100,e,s,gg)){e4F.wxVkey=2
var cCG=_n('app-load-more')
_rz(z,cCG,'loadEnd',101,e,s,gg)
_(e4F,cCG)
}
e4F.wxXCkey=1
e4F.wxXCkey=3
e4F.wxXCkey=3
_(oTE,t3F)
var oDG=_mz(z,'view',['class',102,'hidden',1],[],e,s,gg)
var aFG=_n('small-video')
_rz(z,aFG,'list',104,e,s,gg)
_(oDG,aFG)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,105,e,s,gg)){lEG.wxVkey=1
var tGG=_n('app-nodata')
_rz(z,tGG,'text',106,e,s,gg)
_(lEG,tGG)
}
else if(_oz(z,107,e,s,gg)){lEG.wxVkey=2
var eHG=_n('app-load-more')
_rz(z,eHG,'loadEnd',108,e,s,gg)
_(lEG,eHG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
lEG.wxXCkey=3
_(oTE,oDG)
var bIG=_mz(z,'view',['class',109,'data-item',1,'hidden',2],[],e,s,gg)
var xKG=_v()
_(bIG,xKG)
var oLG=function(cNG,fMG,hOG,gg){
var cQG=_mz(z,'live',['class',114,'data-item',1,'itemData',2],[],cNG,fMG,gg)
_(hOG,cQG)
return hOG
}
xKG.wxXCkey=4
_2z(z,112,oLG,e,s,gg,xKG,'item','index','index')
var oJG=_v()
_(bIG,oJG)
if(_oz(z,117,e,s,gg)){oJG.wxVkey=1
var oRG=_n('app-nodata')
_rz(z,oRG,'text',118,e,s,gg)
_(oJG,oRG)
}
else if(_oz(z,119,e,s,gg)){oJG.wxVkey=2
var lSG=_n('app-load-more')
_rz(z,lSG,'loadEnd',120,e,s,gg)
_(oJG,lSG)
}
oJG.wxXCkey=1
oJG.wxXCkey=3
oJG.wxXCkey=3
_(oTE,bIG)
_(tIE,oTE)
}
tIE.wxXCkey=1
tIE.wxXCkey=3
tIE.wxXCkey=3
_(r,aHE)
var aTG=_mz(z,'app-user-login',['bind:userinfo',121,'id',1],[],e,s,gg)
_(r,aTG)
var tUG=_n('app-privacy-setting')
_rz(z,tUG,'id',123,e,s,gg)
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/editor/index.wxml'] = [$gwx10_XC_23, './tool-package/pages/editor/index.wxml'];else __wxAppCode__['tool-package/pages/editor/index.wxml'] = $gwx10_XC_23( './tool-package/pages/editor/index.wxml' );
	;__wxRoute = "tool-package/pages/editor/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/editor/index.js";define("tool-package/pages/editor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=p(require("../../../utils/util")),n=p(require("../../../requests/request")),r=p(require("./channel/author")),i=p(require("./channel/channel-live")),o=p(require("./channel/channel-chejiahao")),c=p(require("./channel/channel-article")),l=p(require("./channel/channel-video")),s=p(require("./channel/channel-instructions")),u=p(require("./channel/channel-chedan")),h=p(require("./channel/channel-small-video")),d=require("./date");function p(e){return e&&e.__esModule?e:{default:e}}var f=a.default.extend(!0,{},r.default,i.default,o.default,c.default,l.default,s.default,u.default,h.default,{data:{networkAwait:!0,networkFailed:!1,navSlotShow:!1,tabList:d.editorTabList,current:"all",navData:{theme:"white",background:"transparent",showAuthor:!1},authorId:0,memberId:0,identityType:null,memberInfo:null,authorInfo:{avatar:"",name:"",auth:"",sign:"",worksCount:"",fansCount:"",userglory:""},rectList:{},joint:!1,isFromJoint:2},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_authors_home_pv"),e&&"previousVideo"===e.type&&(this.data.selectType=e.type,this.setData({selectType:e.type})),this.onLoading(e)},onLoading:function(a){var r=this;return t(e().mark((function i(){var o,c,l,s,u,h,p,f,m,v,g;return e().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(o=a.authorid?parseInt(a.authorid):0,c=a.memberid?parseInt(a.memberid):0,l=a.identitytype?parseInt(a.identitytype):0,s=2==l,12===l&&(l=0),u=a.current||"",l){i.next=21;break}return i.prev=7,i.next=10,n.default.getUserGcInfo({data:{_appid:"lightapp",userid:c}});case 10:if(!(h=i.sent).returncode&&h.result){i.next=13;break}throw h;case 13:console.log("用户身份：",h.result),p=h.result,f=p.ogc,m=p.ogclist,v=p.pgc,p.pgclist,p.ugc,f&&(o=m[0].gcid,l=1===m[0].subtype?1:2===m[0].subtype?10:0),v&&(l=2,s=!0),i.next=21;break;case 19:i.prev=19,i.t0=i.catch(7);case 21:10!==l||u||(u="video"),g=r.data.selectType,r.setData({authorId:o||0,memberId:c||0,identityType:l||0,tabList:(0,d.handleTab)(l),current:(0,d.getKeyByCurrent)(u,(0,d.handleTab)(l)),joint:s||!1,isFromJoint:a.isFromJoint||2},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.preloadChannelData();case 2:return e.next=4,r.getAuthorInfo();case 4:return e.next=6,r.matchChannel();case 6:return e.next=8,r.getRectInfo();case 8:"previousVideo"===g&&r.setData({current:"video"},(function(){r.matchChannel()}));case 9:case"end":return e.stop()}}),t)}))));case 24:case"end":return i.stop()}}),i,null,[[7,19]])})))()},onReady:function(){},onShow:function(){wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage","shareTimeline"]})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onShareAppMessage:function(){var e=this.data,t=e.authorId,a=e.memberId,n=e.identityType,r=e.authorInfo.name;return getApp().globalShareAction({title:"".concat(r,"的个人主页"),path:"/tool-package/pages/editor/index?authorid=".concat(t,"&memberid=").concat(a,"&identitytype=").concat(n)})},onShareTimeline:function(){var e=this.data,t=e.authorId,a=e.memberId,n=e.identityType,r=e.authorInfo.name;return getApp().globalShareAction({title:"".concat(r,"的个人主页"),path:"/tool-package/pages/editor/index?authorid=".concat(t,"&memberid=").concat(a,"&identitytype=").concat(n)})},onReachBottom:function(e){var t=this.selectComponent("#authorDynamics");t?t.getUserDynamicsInfo():this.matchChannel(1)},onPageScroll:function(e){var t=this.data,a=t.navSlotShow,n=t.navData.theme,r=0;try{r=e.scrollTop}catch(e){}r>20&&"white"===n&&this.setData({"navData.background":"#FFFFFF","navData.theme":"black"}),r<=20&&"black"===n&&this.setData({"navData.background":"transparent","navData.theme":"white"}),r>140&&!a&&this.setData({navSlotShow:!0}),r<=140&&a&&this.setData({navSlotShow:!1})},handleToIpDetail:function(){wx.navigateTo({url:"/tool-package/pages/author-iplocation/index?userid=".concat(this.data.memberId)})},clickTab:function(e){var t=this,a=e.detail.obj.key;console.log(a),this.setData({current:a},(function(){t.matchChannel()}))},preloadChannelData:function(a){var n=this;return t(e().mark((function t(){var a,r,p,f,m,v,g,b,y,x,k,D;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.data,r=a.identityType,p=a.tabList,f=[],2!=r){e.next=24;break}return e.next=5,o.default.preloadArticle.call(n);case 5:return m=e.sent,e.next=8,o.default.preloadVideo.call(n);case 8:return v=e.sent,e.next=11,u.default.preloadData.call(n);case 11:return g=e.sent,e.next=14,s.default.preloadData.call(n);case 14:return b=e.sent,e.next=17,i.default.preloadData.call(n);case 17:return y=e.sent,e.next=20,h.default.preloadData.call(n);case 20:x=e.sent,f=[m,v,g,b,y,x],e.next=31;break;case 24:return e.next=26,c.default.preloadData.call(n);case 26:return k=e.sent,e.next=29,l.default.preloadData.call(n);case 29:D=e.sent,f=[k,D];case 31:Promise.all(f).then((function(e){e.map((function(e){e&&p.splice((0,d.getIndexByKey)(e,p),1)})),n.setData({tabList:p})}));case 32:case"end":return e.stop()}}),t)})))()},matchChannel:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=this.data,a=t.current,n=t.identityType;switch(a){case"all":o.default.onFunction.call(this,e);break;case"article":2==n?o.default.onFunction.call(this,e):c.default.onFunction.call(this,e);break;case"video":2==n?o.default.onFunction.call(this,e):l.default.onFunction.call(this,e);break;case"chedan":u.default.onFunction.call(this,e);break;case"instructions":s.default.onFunction.call(this,e);break;case"smallvideo":h.default.onFunction.call(this,e);break;case"live":i.default.onFunction.call(this,e)}},getRectInfo:function(){var e=this,t=this.data.rectList,a=wx.createSelectorQuery().in(this);a.select("#navigation").boundingClientRect(),a.select("#main__content").boundingClientRect(),a.exec((function(a){a[0]&&(t.nav=a[0]),a[1]&&(t.mainContent=a[1]),e.setData({rectList:t})}))}});Page(f);
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/editor/index.js'});require("tool-package/pages/editor/index.js");$gwx10_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_24 || [];
function gz$gwx10_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'clearAllItem'])
Z([3,'clearBrandItem'])
Z([[7],[3,'selectedBrand']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_24=true;
var x=['./tool-package/pages/filter-brand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_24_1()
var bWG=_mz(z,'pageLoading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bWG)
var oXG=_mz(z,'page-top',['bind:clearAll',3,'bind:clearItem',1,'selectedFilter',2],[],e,s,gg)
_(r,oXG)
var xYG=_n('app-privacy-setting')
_rz(z,xYG,'id',6,e,s,gg)
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = [$gwx10_XC_24, './tool-package/pages/filter-brand/index.wxml'];else __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = $gwx10_XC_24( './tool-package/pages/filter-brand/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-brand/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-brand/index.js";define("tool-package/pages/filter-brand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/slicedToArray"),a=r(require("../../../requests/request.js")),n=r(require("../../../utils/debounce.js")),i=r(require("../../../utils/throttle"));function r(t){return t&&t.__esModule?t:{default:t}}var c=getApp(),o=c.AH_STAT,l=c.globalData.isIphoneX,s="";function d(t){a.default.getAllBrandList({}).then((function(e){if(0==e.returncode&&e.result.length){var a=e.result,n=a.map((function(t){return t.firstletter}));t.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){t.renderSelected();var e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}else t.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.warn(e),t.setData({networkAwait:!1,networkFailed:!0})}))}Page({data:{isIphoneX:l,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,selectedBrand:[]},onLoad:function(t){var e;o.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),"[]"!=t.selectedBrand&&(e=JSON.parse(t.selectedBrand),this.setData({selectedBrand:e})),s="",this.__scrollTo=(0,i.default)(this._scrollTo,100,{}),this.__onScroll=(0,i.default)(this._onScroll,100,{})},onReady:function(){d(this)},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){d(t)}))},renderSelected:function(){var t=this.data,a=t.list,n=t.selectedBrand;0!=n.length&&(n.map((function(t){var n=t.index.split("-"),i=e(n,2),r=i[0],c=i[1];a[r].branditems[c].checked=!0})),this.setData({list:a}),this.filterSelected())},checkBrand:(0,n.default)((function(e){var a=e.currentTarget.dataset,n=a.pindex,i=a.cindex,r=this.data.list,c="list[".concat(n,"].branditems[").concat(i,"].checked"),o=r[n].branditems[i].checked;this.setData(t({},c,!o)),this.filterSelected()}),100),filterSelected:function(t){var e=this.data.list,a=[];e.map((function(t,e){t.branditems.map((function(t,n){t.checked&&a.push({key:"brandid",type:"brand",name:t.name,index:"".concat(e,"-").concat(n),value:t.id})}))})),this.setData({selectedBrand:a})},clearBrandItem:function(a){var n=a.detail.item.index.split("-"),i=e(n,2),r=i[0],c=i[1],o=this.data.list,l="list[".concat(r,"].branditems[").concat(c,"].checked"),s=o[r].branditems[c].checked;this.setData(t({},l,!s)),this.filterSelected()},clearAllItem:function(t){var e=this.data.list;e.forEach((function(t){t.branditems.forEach((function(t){t.checked=!1}))})),this.setData({list:e}),this.filterSelected()},clickConfirm:function(t){var e=this.data.selectedBrand,a=getCurrentPages(),n=a[a.length-2];n.setData({selectedBrand:e},(function(){n.handleTopList(),n.getSeriesData()})),wx.navigateBack({delta:0})},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data,n=a._tops,i=a.alphabet,r=e,c="";if(r<n[0])c=i[0];else for(var o=0,l=n.length;o<l-1;o++)r>=n[o]&&r<n[o+1]&&(c=i[o]);c||(c=i[i.length-1]),c!=a.current&&this.setData({current:c})},intoViewStart:function(t){s&&clearTimeout(s),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var n=Math.floor((a-e._anchorTop)/e._anchorItemH),i=e.alphabet[n];i!=e.current&&this.setData({current:i,intoView:i,touching:!0})}},intoViewEnd:function(){var t=this;s=setTimeout((function(){clearTimeout(s),t.data.touching=!1,t.setData({touching:!1})}),500)}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter-brand/index.js'});require("tool-package/pages/filter-brand/index.js");$gwx10_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_25 || [];
function gz$gwx10_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content__block__list'])
Z([[2,'!='],[[6],[[7],[3,'renderItemData']],[3,'engName']],[1,'levelid']])
Z([3,'cindex'])
Z([3,'contentItem'])
Z([[6],[[7],[3,'renderItemData']],[3,'list']])
Z([3,'index'])
Z([3,'clickFilterItem'])
Z([a,[3,'list__item list__item--'],[[6],[[7],[3,'contentItem']],[3,'checked']]])
Z([[7],[3,'cindex']])
Z([[7],[3,'pindex']])
Z([[2,'>'],[[6],[[6],[[7],[3,'contentItem']],[3,'list']],[3,'length']],[1,0]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'level_item'])
Z(z[8])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_25=true;
var x=['./tool-package/pages/filter-select/components/filter-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_25_1()
var f1G=_n('view')
_rz(z,f1G,'class',0,e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,1,e,s,gg)){c2G.wxVkey=1
var h3G=_v()
_(c2G,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_mz(z,'view',['bindtap',6,'class',1,'data-cindex',2,'data-pindex',3],[],o6G,c5G,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,10,o6G,c5G,gg)){e0G.wxVkey=1
}
e0G.wxXCkey=1
_(l7G,t9G)
return l7G
}
h3G.wxXCkey=2
_2z(z,4,o4G,e,s,gg,h3G,'contentItem','cindex','index')
}
else{c2G.wxVkey=2
var bAH=_v()
_(c2G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_mz(z,'view',['bindtap',15,'class',1,'data-cindex',2],[],oDH,xCH,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,18,oDH,xCH,gg)){oHH.wxVkey=1
}
oHH.wxXCkey=1
_(fEH,hGH)
return fEH
}
bAH.wxXCkey=2
_2z(z,13,oBH,e,s,gg,bAH,'contentItem','cindex','index')
}
c2G.wxXCkey=1
_(r,f1G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-select/components/filter-item/index.wxml'] = [$gwx10_XC_25, './tool-package/pages/filter-select/components/filter-item/index.wxml'];else __wxAppCode__['tool-package/pages/filter-select/components/filter-item/index.wxml'] = $gwx10_XC_25( './tool-package/pages/filter-select/components/filter-item/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-select/components/filter-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-select/components/filter-item/index.js";define("tool-package/pages/filter-select/components/filter-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e,i=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../@babel/runtime/helpers/objectSpread2");(e=require("../../../../../utils/debounce"))&&e.__esModule;Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{condition:{type:Object,value:null,observer:function(e){e&&this.updateItemData(e)}},itemData:{type:Object,value:null},pindex:{type:Number,value:null},cItemLength:{type:Number,value:null}},data:{renderItemData:null},lifetimes:{created:function(){this.setData({renderItemData:this.data.itemData})}},methods:{clickFilterItem:function(e){var n=this.data,c=n.renderItemData,r=n.renderItemData,a=r.engName,s=r.list,o=e.currentTarget.dataset,d=o.pindex,l=o.cindex,h=s,u=t({},this.data.condition),f=[];if(d>3){if(s[l].list.length>0)return s.forEach((function(e){e.showMoreSelect=!1})),s[l].showMoreSelect=!0,h=s,this.setData({renderItemData:t(t({},c),{},{list:h})}),this.triggerEvent("popupTop",{list:s[l],pindex:d}),!1;if(s[l].checked)if(this.data.condition.mainconfig&&this.data.condition.mainconfig==s[l].serviceindex)f="-1";else{var p=(f=this.data.condition.mainconfig.split(",")).indexOf(s[l].serviceindex);f.splice(p,1),f=f.toString()}else this.data.condition.mainconfig&&"-1"!=this.data.condition.mainconfig?((f=this.data.condition.mainconfig.split(",")).push(s[l].serviceindex),f=f.toString()):(f.push(s[l].serviceindex),f=f.toString());return h=s.map((function(e){return f.split(",").includes(e.serviceindex)?e.checked=!0:e.checked=!1,e})),u=t(t({},this.data.condition),{},{mainconfig:f}),this.setData({renderItemData:t(t({},c),{},{list:h})}),void this.triggerEvent("change",u)}if("price"==a){if("customprice"==s[l].specialid)return this.triggerEvent("slider",s[l]),!1;this.data.condition.isCustomprice=0,s[l].checked?(f="-1",h=s.map((function(e){return e.serviceindex==f.toString?e.checked=!0:e.checked=!1,e}))):(f=(f=[s[l].serviceindex]).toString(),h=s.map((function(e){return e.serviceindex==f?e.checked=!0:e.checked=!1,e})))}else if("orderid"==a)f=(f=[s[l].serviceindex]).toString(),h=s.map((function(e){return e.serviceindex==f?e.checked=!0:e.checked=!1,e}));else{if(s[l].list.length>0)return s.forEach((function(e){e.showMoreSelect=!1})),s[l].showMoreSelect=!0,h=s,this.setData({renderItemData:t(t({},c),{},{list:h})}),this.triggerEvent("popupTop",s[l]),!1;if(s[l].checked)if(this.data.condition[a]&&this.data.condition[a]==s[l].serviceindex)f="-1";else{var m=(f=this.data.condition[a].split(",")).indexOf(s[l].serviceindex);f.splice(m,1),f=f.toString()}else this.data.condition[a]&&"-1"!=this.data.condition[a]?((f=this.data.condition[a].split(",")).push(s[l].serviceindex),f=f.toString()):f=s[l].serviceindex;h=s.map((function(e){return e.serviceindex==f?e.checked=!0:e.checked=!1,e}))}u=t(t({},this.data.condition),{},i({},a,f)),this.setData({renderItemData:t(t({},c),{},{list:h})}),this.triggerEvent("change",u)},updateItemData:function(e){var i=this.data,n=i.renderItemData,c=i.itemData,r=i.itemData,a=r.engName,s=r.list,o=[];if(["safeconfig","manipulationconfig","outrconfig","innerconfig","seatconfig","mediaconfig","lampconfig","glassconfig","airconditionconfig","intelligenthardware"].includes(a)&&(o=s.map((function(i){return i.list.forEach((function(i){e.subconfig&&(i.serviceindex.split(",").every((function(i){return-1!==e.subconfig.split(",").indexOf(i)}))?i.checked=!0:i.checked=!1)})),i})),o=s.map((function(i){return i.list&&i.list.length>0?i.list.forEach((function(e){i.checked=i.list.some((function(e){return e.checked}))})):e.mainconfig&&i.serviceindex.split(",").every((function(i){return-1!==e.mainconfig.split(",").indexOf(i)}))?i.checked=!0:i.checked=!1,i.showMoreSelect=!1,i})),this.setData({renderItemData:t(t({},c),{},{list:o})})),n&&!e[a])return!1;"orderid"==a?o=s.map((function(i){return i.checked=i.serviceindex===e[a].toString(),i})):"price"==a?1==this.data.condition.isCustomprice?(s.forEach((function(e){return e.checked=!1,e})),s[s.length-1].checked=!0,o=s):o=s.map((function(i){return e[a]&&(i.checked=i.serviceindex==e[a].toString()),i})):(o=s.map((function(i){return i.list.forEach((function(i){e[a]&&i.serviceindex.split(",").every((function(i){return-1!==e[a].split(",").indexOf(i)}))?i.checked=!0:i.checked=!1})),i})),o=s.map((function(i){return i.list&&i.list.length>0?i.list.forEach((function(e){i.checked=i.list.some((function(e){return e.checked}))})):e[a]&&e[a].split(",").includes(i.serviceindex)?i.checked=!0:i.checked=!1,i.showMoreSelect=!1,i}))),this.setData({renderItemData:t(t({},c),{},{list:o})})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter-select/components/filter-item/index.js'});require("tool-package/pages/filter-select/components/filter-item/index.js");$gwx10_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_26 || [];
function gz$gwx10_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_26=true;
var x=['./tool-package/pages/filter-select/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-select/components/popup/index.wxml'] = [$gwx10_XC_26, './tool-package/pages/filter-select/components/popup/index.wxml'];else __wxAppCode__['tool-package/pages/filter-select/components/popup/index.wxml'] = $gwx10_XC_26( './tool-package/pages/filter-select/components/popup/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-select/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-select/components/popup/index.js";define("tool-package/pages/filter-select/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../../@babel/runtime/helpers/defineProperty"),i=(t=require("../../../../../utils/commonAnimation"))&&t.__esModule?t:{default:t};Component({properties:{list:{type:Array,value:[],observer:function(t){t&&t.length>0&&this.isHadChecked(t)}}},data:{isChecked:!1,animationData:{}},attached:function(t){this.allSelect()},lifetimes:{ready:function(){var t;t=i.default.relatedShow(!0),this.setData({animationData:t})}},methods:{isHadChecked:function(t){var e=t.filter((function(t){return t.checked})).length>0;this.setData({isChecked:e})},clickMask:function(t){this.triggerEvent("clickMask")},clickItem:function(t){var i=t.currentTarget.dataset,a=i.index,n=(i.item.type,this.data.list),c="list[".concat(a,"].checked"),s=n[a],r=!s.checked;if(getApp().ah_stat().Event.stat("evt","click","selection_more_list","条件筛选-".concat(s.name)),this.setData(e({},c,r)),0==a)return n.forEach((function(t,e){e>=1&&(t.checked=r)})),this.setData({list:n}),void this.isHadChecked(n);this.allSelect()},allSelect:function(t){var e=this.data.list,i=e.filter((function(t,e){return e>=1})).every((function(t){return t.checked}));this.setData({"list[0].checked":i}),this.isHadChecked(e)},checkAll:function(){var t=this.data.list;t.map((function(t){return t.checked=!0,t})),this.setData({list:t}),this.isHadChecked(t)},define:function(t){var e=this.data.list.filter((function(t,e){return e>=1}));this.triggerEvent("define",e)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter-select/components/popup/index.js'});require("tool-package/pages/filter-select/components/popup/index.js");$gwx10_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_27 || [];
function gz$gwx10_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-color: #FFF;'])
Z([1,true])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'条件筛选'])
Z([3,'parent'])
Z([a,[3,'height:calc(100vh - '],[[7],[3,'navigationBarHeight']],[3,'px)']])
Z([3,'clearAllItem'])
Z([3,'clearFilterItem'])
Z([[7],[3,'selectedFilter']])
Z([3,'onScroll'])
Z([3,'main__content'])
Z([[7],[3,'currentScrollValue']])
Z(z[1])
Z([3,'pindex'])
Z([3,'cItem'])
Z([[7],[3,'filterData']])
Z([3,'index'])
Z([3,'detailItem'])
Z([[6],[[7],[3,'cItem']],[3,'list']])
Z([3,'detailIndex'])
Z([3,'filterChangeClick'])
Z([3,'openPopup'])
Z([3,'openSlider'])
Z([[6],[[6],[[7],[3,'cItem']],[3,'list']],[3,'length']])
Z([[7],[3,'condition']])
Z([[7],[3,'detailItem']])
Z([[7],[3,'pindex']])
Z([[2,'==='],[[6],[[7],[3,'detailItem']],[3,'engName']],[1,'brandid']])
Z([[7],[3,'showMoreSelect']])
Z([3,'clickMask'])
Z([3,'clickDefine'])
Z([3,'popup'])
Z([[7],[3,'moreSelectList']])
Z([[7],[3,'showSlider']])
Z([3,'closeSlider'])
Z([3,'catchtouchmove'])
Z([3,'slider__range'])
Z(z[37])
Z([3,'preventClick'])
Z([3,'slider-box-container'])
Z([3,'priceChange'])
Z([[7],[3,'sliderValue']])
Z([[7],[3,'renderValues']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_27=true;
var x=['./tool-package/pages/filter-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_27_1()
var lKH=_n('view')
_rz(z,lKH,'style',0,e,s,gg)
var eNH=_mz(z,'app-navigation',['back',1,'background',1,'home',2,'title',3],[],e,s,gg)
_(lKH,eNH)
var bOH=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oPH=_mz(z,'page-top',['bind:clearAll',7,'bind:clearItem',1,'selectedFilter',2],[],e,s,gg)
_(bOH,oPH)
var xQH=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',10,'class',1,'scrollIntoView',2,'scrollWithAnimation',3],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_v()
_(oVH,oXH)
var lYH=function(t1H,aZH,e2H,gg){
var x5H=_mz(z,'filterItem',['bind:change',21,'bind:popupTop',1,'bind:slider',2,'cItemLength',3,'condition',4,'itemData',5,'pindex',6],[],t1H,aZH,gg)
_(e2H,x5H)
var o4H=_v()
_(e2H,o4H)
if(_oz(z,28,t1H,aZH,gg)){o4H.wxVkey=1
}
o4H.wxXCkey=1
return e2H
}
oXH.wxXCkey=4
_2z(z,19,lYH,hUH,cTH,gg,oXH,'detailItem','index','detailIndex')
return oVH
}
oRH.wxXCkey=4
_2z(z,16,fSH,e,s,gg,oRH,'cItem','pindex','index')
_(bOH,xQH)
_(lKH,bOH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,29,e,s,gg)){aLH.wxVkey=1
var o6H=_mz(z,'popup',['bind:clickMask',30,'bind:define',1,'id',2,'list',3],[],e,s,gg)
_(aLH,o6H)
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,34,e,s,gg)){tMH.wxVkey=1
var f7H=_mz(z,'view',['bindtap',35,'catchtouchmove',1,'class',2,'slot',3],[],e,s,gg)
var c8H=_mz(z,'view',['catchtap',39,'class',1],[],e,s,gg)
var h9H=_mz(z,'price-slider',['bind:change',41,'ranges',1,'values',2],[],e,s,gg)
_(c8H,h9H)
_(f7H,c8H)
_(tMH,f7H)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
tMH.wxXCkey=3
_(r,lKH)
var o0H=_n('app-privacy-setting')
_rz(z,o0H,'id',44,e,s,gg)
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-select/index.wxml'] = [$gwx10_XC_27, './tool-package/pages/filter-select/index.wxml'];else __wxAppCode__['tool-package/pages/filter-select/index.wxml'] = $gwx10_XC_27( './tool-package/pages/filter-select/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-select/index.js";define("tool-package/pages/filter-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../@babel/runtime/helpers/objectSpread2"),a=d(require("../../../requests/request")),r=d(require("../../../utils/debounce")),n=d(require("../../../utils/util")),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=c(t);if(i&&i.has(e))return i.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var s=r?Object.getOwnPropertyDescriptor(e,n):null;s&&(s.get||s.set)?Object.defineProperty(a,n,s):a[n]=e[n]}a.default=e,i&&i.set(e,a);return a}(require("../../utils/conditionData")),o=d(require("./modules/brand"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(c=function(e){return e?i:t})(e)}function d(e){return e&&e.__esModule?e:{default:e}}var l=[],h=[],u=n.default.extend(!0,{},o.default,{data:{sliderValue:[0,100],temporarySliderValue:[0,100],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",renderValues:[0,5,10,15,20,25,40,60,80,99,100],showSlider:!1,condition:{},pageType:"",navigationBarHeight:0,filterData:s.conditionData,checkList:s.checkList,switchList:[],currentIndex:"A0",currentScrollValue:"",selectedFilter:[],selectedBrand:[],showMoreSelect:!1,seriesCount:"**"},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),"newcar"===e.pageType?getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_newcar_pv"):getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_evcar_pv"),e.selectedBrand&&this.setData({selectedBrand:JSON.parse(e.selectedBrand)});var i={};for(var a in e)this.data.checkList.includes(a)&&(i[a]=e[a]);e.isCustomprice&&(i.isCustomprice=e.isCustomprice,1==i.isCustomprice&&this.handleSliderInfo(i.price)),i=Object.assign(i,this.data.condition),this.setData({condition:i,navigationBarHeight:getApp().globalData.navigationBarHeight,pageType:e.pageType,sceneNames:e.auto_open_from||""},(function(){t.handleTopList(),t.getSeriesData(),t.handelFilterData(),t.handelSwitchTitle()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onReachBottom:function(){},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",desc:"按条件搜寻您要找的车",path:"/tool-package/pages/filter/index"})},onScroll:function(e){var t=0;try{t=e.detail.scrollTop}catch(e){}var i,a=t+60;if(a<l[0])i=l[0];else for(var r=0,n=l.length;r<n-1;r++)a>=l[r]&&a<l[r+1]&&(i=l[r]);if(!(Math.abs(i-a)>50)){i||(i=l[l.length-1]);var s=l.indexOf(i);h[s]!=this.data.currentIndex&&this.setData({currentIndex:h[s]})}},openSlider:function(e){this.setData({showSlider:!0})},handleSliderInfo:function(e){var t=e.split("_");t[0]<=1&&100==t[1]?this.data.temporarySliderShowPrice="不限价格":t[0]>1&&100==t[1]?this.data.temporarySliderShowPrice=t[0]+"万以上":t[0]>1&&t[1]<100?this.data.temporarySliderShowPrice=t[0]+"-"+t[1]+"万":t[0]<=1&&t[1]<100&&(this.data.temporarySliderShowPrice=t[1]+"万以下"),this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:t,temporarySliderValue:t})},priceChange:function(e){e.detail[0]<=1&&100==e.detail[1]?this.data.temporarySliderShowPrice="不限价格":e.detail[0]>1&&100==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<100?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<100&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以下"),this.setData({temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},sureSlider:function(e){var t=this;this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:this.data.temporarySliderValue}),this.data.sliderValue[0]<=1&&this.data.sliderValue[1]>99?(this.data.condition.isCustomprice=0,this.data.condition.price="-1"):(this.data.condition.price=this.data.sliderValue[0]+"_"+this.data.sliderValue[1],this.data.condition.isCustomprice=1),this.setData({condition:this.data.condition},(function(){t.closeSlider(),t.handleTopList(),t.getSeriesData()}))},closeSlider:function(){0!=this.data.condition.isCustomprice&&this.data.condition.isCustomprice||this.setData({sliderShowPrice:"不限价格",sliderValue:[0,100]}),this.setData({temporarySliderShowPrice:this.data.sliderShowPrice,temporarySliderValue:this.data.sliderValue,showSlider:!1})},selectBrand:function(e){var t=this.data.selectedBrand,i=JSON.stringify(t);wx.navigateTo({url:"/tool-package/pages/filter-brand/index?selectedBrand=".concat(i)})},submitFilter:function(e){var t=0;this.data.selectedFilter.forEach((function(e){"levelid"!=e.serviceKey&&"price"!=e.serviceKey&&"orderid"!=e.serviceKey&&(t+=1)}));var i=getCurrentPages();i[i.length-2].setData({changeCondition:!0,condition:this.data.condition,chooseOtherNumber:t,selectedBrand:this.data.selectedBrand,sliderShowPrice:this.data.sliderShowPrice,temporarySliderShowPrice:this.data.sliderShowPrice,sliderValue:this.data.sliderValue,temporarySliderValue:this.data.sliderValue},(function(){})),wx.navigateBack({delta:1}),getApp().ah_stat().Event.stat("evt","click","selection_more_confirm","条件筛选-确认")},handleTopList:function(){var e=this,t=[];if(this.data.filterData.forEach((function(i){i.list.forEach((function(i){i.list.forEach((function(i){var a=function(a){"price"===a&&1==e.data.condition.isCustomprice||a===i.serviceKey&&i.serviceindex.split(",").every((function(t){return-1!==e.data.condition[a].split(",").indexOf(t)}))&&t.push(i);try{i.list.forEach((function(r){if("levelid"===i.serviceKey){var n=i.list.filter((function(e,t){return t>=1}));n=n.map((function(e){return e.serviceindex}));if(s=e.data.condition[a].split(","),n.every((function(e){return s.includes(e)})))throw t.push(i),new Error("error");a===r.serviceKey&&e.data.condition[a].split(",").includes(r.serviceindex)&&t.push(r)}else a===r.serviceKey&&r.serviceindex.split(",").every((function(t){return-1!==e.data.condition[a].split(",").indexOf(t)}))&&t.push(r);var s}))}catch(e){}};for(var r in e.data.condition)a(r)}))}))})),1==this.data.condition.isCustomprice){var i={list:[],name:this.data.sliderShowPrice,serviceKey:"price",serviceindex:this.data.sliderValue[0]+"_"+this.data.sliderValue[1]};t.push(i)}t=this.data.selectedBrand.concat(t),this.setData({selectedFilter:t})},handelFilterData:function(){var e=this.data,t=e.filterData,i=e.pageType;t.forEach((function(e,t){e._index=t,e.list.forEach((function(e,a){e._index="".concat(t,"-").concat(a),e.list.forEach((function(e,r){e._index="".concat(t,"-").concat(a,"-").concat(r),e.childrenlist&&0!=e.childrenlist.length&&e.childrenlist[0].list.forEach((function(n,s){n._index="".concat(t,"-").concat(a,"-").concat(r,"-").concat(s),"evcar"==i&&"newenergy"==e.ident&&(n.checked=!0,e.childrenlist[0].list[4].checked=!1,e.childrenlist[0].list[0].checked=!1)}))}))}))})),this.data.filterData=t,this.setData({filterData:t})},handelSwitchTitle:function(e){var t=this,i=this.data.filterData.map((function(e){return{name:e.name,key:"A"+e._index}}));this.setData({switchList:i},(function(){t.getElementHeight()}))},clickSwitch:function(e){var t=e.currentTarget.dataset.key;t!=this.data.currentIndex&&this.setData({currentIndex:t,currentScrollValue:t})},filterChangeClick:function(e){var t=this,i=e.detail;0==i.isCustomprice&&i.price&&this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]}),this.setData({condition:i},(function(){t.getSeriesData(),t.handleTopList()}))},clickDefine:function(e){var t=this,a=e.detail,r=a[0].serviceKey,n=i({},this.data.condition);n[r]&&-1!=n[r]||(n[r]=[],a.forEach((function(e){e.checked&&n[r].push(e.serviceindex)}))),n[r]=n[r].toString(),a.forEach((function(e){if(e.checked)e.serviceindex.split(",").length>1?-1==n[r].indexOf(e.serviceindex)&&(n[r]=n[r]+","+e.serviceindex):n[r].split(",").includes(e.serviceindex)||(n[r]=n[r]+","+e.serviceindex);else if(e.serviceindex.split(",").length>1){if(-1!=n[r].indexOf(e.serviceindex)){var t=new RegExp(e.serviceindex);n[r]=n[r].replace(t,"");var i=n[r].split(",").filter((function(e){return e}));0==i.length?n[r]="-1":n[r]=i.toString()}}else if(n[r].split(",").includes(e.serviceindex)){n[r]=n[r].split(",");var a=n[r].indexOf(e.serviceindex);n[r].splice(a,1),n[r].length>0?n[r]=n[r].toString():n[r]="-1"}})),this.setData({condition:n,showMoreSelect:!1},(function(){t.handleTopList(),t.getSeriesData()}))},clickMask:function(e){this.setData({condition:this.data.condition,showMoreSelect:!1})},openPopup:function(e){var t=e.detail;e.detail.pindex?(t=e.detail.list,this.data.condition.subconfig||(this.data.condition.subconfig="-1")):this.data.condition[t.serviceKey]||(this.data.condition[t.serviceKey]="-1"),this.setData({moreSelectList:t.list,showMoreSelect:!0})},clearFilterItem:function(e){var t=this,i=e.detail.item;if("brand"===i.type)return this.clearBarendItem(i),!1;if(i.list&&i.list.length>0){if("levelid"===i.serviceKey){var a,r=i.list.filter((function(e,t){return t>=1}));r=r.map((function(e){return e.serviceindex})),0===(a=this.data.condition.levelid.split(",").filter((function(e){return!r.includes(e)}))).length?this.data.condition.levelid="-1":this.data.condition.levelid=a.toString()}}else for(var n in this.data.condition)if(n===i.serviceKey)if("price"===n&&(this.data.condition.isCustomprice=0,this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]})),this.data.condition[n].split(",").length>1)if(i.serviceindex.split(",").length>1){var s=new RegExp(i.serviceindex);this.data.condition[n]=this.data.condition[n].replace(s,"");var o=this.data.condition[n].split(",").filter((function(e){return e}));0==o.length?this.data.condition[n]="-1":this.data.condition[n]=o.toString()}else{var c=this.data.condition[n].split(",").indexOf(i.serviceindex);this.data.condition[n]=this.data.condition[n].split(","),this.data.condition[n].splice(c,1),this.data.condition[n]=this.data.condition[n].toString()}else this.data.condition[n]="-1";this.setData({condition:this.data.condition},(function(){t.handleTopList(),t.getSeriesData()}))},clearBarendItem:function(e){var t=this,i=e;this.data.selectedBrand.forEach((function(e,a){e.value===i.value&&t.data.selectedBrand.splice(a,1)})),this.setData({selectedBrand:this.data.selectedBrand},(function(){t.handleTopList(),t.getSeriesData()}))},clearAllItem:function(e){var t=this;for(var i in this.data.condition)"orderid"!=i&&"isCustomprice"!=i&&(this.data.condition[i]="-1"),"isCustomprice"===i&&(this.data.condition[i]=0);this.setData({condition:this.data.condition,selectedBrand:[],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]},(function(){t.handleTopList(),t.getSeriesData()}))},getSeriesData:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,s,o,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(s in 1==(n=i({},this.data.condition)).isCustomprice&&n.price&&-1!=n.price&&100==n.price.split("_")[1]&&(n.price=n.price.split("_")[0]+"_80000000"),delete n.isCustomprice,n)"-1"==n[s]&&delete n[s];return(o=this.data.selectedBrand.map((function(e){return e.value}))).length>0&&(n.brandid=o.toString()),console.log(n,"准备入的参数，2页面"),e.next=9,a.default.getSeriesItemsByCondtionNew({data:n});case 9:0==(c=e.sent).returncode&&(d=c.result.result,this.setData({seriesCount:d.seriescount}),0==d.seriescount&&wx.showToast({title:"未找到符合条件的车系，再看看吧",icon:"none"}));case 11:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),0),getElementHeight:function(e){var t=this.data.switchList,i=[],a=wx.createSelectorQuery().in(this);a.selectAll(".main__content__block").boundingClientRect(),a.exec((function(e){h=t.map((function(e){return e.key})),e[0].map((function(e){i.push(e.top)})),l=i}))}});Page(u);
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter-select/index.js'});require("tool-package/pages/filter-select/index.js");$gwx10_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_28 || [];
function gz$gwx10_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cindex'])
Z([3,'cItem'])
Z([[6],[[7],[3,'renderItemData']],[3,'list']])
Z([3,'index'])
Z([3,'clickFilterItem'])
Z([a,[3,'list__item list__item--'],[[6],[[7],[3,'cItem']],[3,'checked']]])
Z([[7],[3,'cindex']])
Z([[2,'>'],[[6],[[6],[[7],[3,'cItem']],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_28=true;
var x=['./tool-package/pages/filter/components/filter-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_28_1()
var oBI=_v()
_(r,oBI)
var lCI=function(tEI,aDI,eFI,gg){
var oHI=_mz(z,'view',['bindtap',4,'class',1,'data-cindex',2],[],tEI,aDI,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,7,tEI,aDI,gg)){xII.wxVkey=1
}
xII.wxXCkey=1
_(eFI,oHI)
return eFI
}
oBI.wxXCkey=2
_2z(z,2,lCI,e,s,gg,oBI,'cItem','cindex','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/components/filter-item/index.wxml'] = [$gwx10_XC_28, './tool-package/pages/filter/components/filter-item/index.wxml'];else __wxAppCode__['tool-package/pages/filter/components/filter-item/index.wxml'] = $gwx10_XC_28( './tool-package/pages/filter/components/filter-item/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/components/filter-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/components/filter-item/index.js";define("tool-package/pages/filter/components/filter-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../@babel/runtime/helpers/objectSpread2");(e=require("../../../../../utils/debounce"))&&e.__esModule;Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{condition:{type:Object,value:null,observer:function(e){e&&this.updateItemData(e)}},itemData:{type:Object,value:null},pageid:{type:Number,value:null}},data:{renderItemData:null},lifetimes:{created:function(){this.setData({renderItemData:this.data.itemData})}},methods:{clickFilterItem:function(e){var n=this.data,c=n.renderItemData,r=n.renderItemData,a=r.engName,d=r.list,s=e.currentTarget.dataset.cindex,o=1;"levelid"===a&&(o=1),"price"===a&&(o=2),"orderid"===a&&(o=3),getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:o});var l=d,h=i({},this.data.condition),u=[];if("price"==a){if("customprice"==d[s].specialid)return this.triggerEvent("slider",d[s]),!1;this.data.condition.isCustomprice=0,d[s].checked?(u="-1",l=d.map((function(e){return e.serviceindex==u?e.checked=!0:e.checked=!1,e}))):(u=d[s].serviceindex,l=d.map((function(e){return e.serviceindex==u?e.checked=!0:e.checked=!1,e})))}else if("orderid"==a)u=d[s].serviceindex,l=d.map((function(e){return e.serviceindex==u?e.checked=!0:e.checked=!1,e}));else{if(d[s].list.length>0&&d[s].checked)return d.forEach((function(e){e.showMoreSelect=!1})),d[s].showMoreSelect=!0,l=d,this.setData({renderItemData:i(i({},c),{},{list:l})}),this.triggerEvent("popupTop",d[s]),!1;if(d[s].list&&d[s].list.length>0)u=(u=d[s].list.map((function(e,t){return e.serviceindex}))).filter((function(e,t){return t>=1})),u=this.data.condition[a]&&"-1"!=this.data.condition[a]?this.data.condition[a].split(",").concat(u):u,d.forEach((function(e){e.list.forEach((function(e){u.forEach((function(t){t==e.serviceindex&&e.checked}))})),e.checked=e.list.some((function(e){return e.checked}))})),l=d,u=u.toString();else{if(d[s].checked)if(this.data.condition[a]&&this.data.condition[a]==d[s].serviceindex)u="-1";else{var p=(u=this.data.condition[a].split(",")).indexOf(d[s].serviceindex);u.splice(p,1),u=u.toString()}else this.data.condition[a]&&"-1"!=this.data.condition[a]?((u=this.data.condition[a]?this.data.condition[a].split(","):[]).push(d[s].serviceindex),u=u.toString()):u=d[s].serviceindex;l=d.map((function(e){return e.serviceindex==u?e.checked=!0:e.checked=!1,e}))}}h=i(i({},this.data.condition),{},t({},a,u)),this.setData({renderItemData:i(i({},c),{},{list:l})}),this.triggerEvent("change",h)},updateItemData:function(e){var t=this.data,n=t.renderItemData,c=t.itemData,r=t.itemData,a=r.engName,d=r.list;if(n&&!e[a])return!1;var s=[];"orderid"==a?s=d.map((function(t){return t.checked=t.serviceindex===e[a],t})):"price"==a?1==this.data.condition.isCustomprice?(d.forEach((function(e){return e.checked=!1,e})),d[d.length-1].checked=!0,s=d):s=d.map((function(t){return e[a]&&(t.checked=t.serviceindex==e[a]),t})):(s=d.map((function(t){return t.list.forEach((function(t){e[a]&&e[a].split(",").includes(t.serviceindex)?t.checked=!0:t.checked=!1})),t})),s=d.map((function(t){return t.list&&t.list.length>0?t.list.forEach((function(e){t.checked=t.list.some((function(e){return e.checked}))})):e[a]&&e[a].split(",").includes(t.serviceindex)?t.checked=!0:t.checked=!1,t.showMoreSelect=!1,t}))),this.setData({renderItemData:i(i({},c),{},{list:s})})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter/components/filter-item/index.js'});require("tool-package/pages/filter/components/filter-item/index.js");$gwx10_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_29 || [];
function gz$gwx10_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hiddenNumber']]])
Z([[2,'!'],[[7],[3,'hiddenIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_29=true;
var x=['./tool-package/pages/filter/components/list-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_29_1()
var fKI=_v()
_(r,fKI)
if(_oz(z,0,e,s,gg)){fKI.wxVkey=1
var cLI=_v()
_(fKI,cLI)
if(_oz(z,1,e,s,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
}
fKI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/components/list-series/index.wxml'] = [$gwx10_XC_29, './tool-package/pages/filter/components/list-series/index.wxml'];else __wxAppCode__['tool-package/pages/filter/components/list-series/index.wxml'] = $gwx10_XC_29( './tool-package/pages/filter/components/list-series/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/components/list-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/components/list-series/index.js";define("tool-package/pages/filter/components/list-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{condition:{type:Object,observer:function(t){}},showMonth:{type:Number,observer:function(t){}},item:{type:Object,observer:function(t){}}},attached:function(t){},data:{},methods:{inquiryTap:function(t){this.triggerEvent("inquiryTap",t.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter/components/list-series/index.js'});require("tool-package/pages/filter/components/list-series/index.js");$gwx10_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_30 || [];
function gz$gwx10_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_30=true;
var x=['./tool-package/pages/filter/components/popup-top/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/components/popup-top/index.wxml'] = [$gwx10_XC_30, './tool-package/pages/filter/components/popup-top/index.wxml'];else __wxAppCode__['tool-package/pages/filter/components/popup-top/index.wxml'] = $gwx10_XC_30( './tool-package/pages/filter/components/popup-top/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/components/popup-top/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/components/popup-top/index.js";define("tool-package/pages/filter/components/popup-top/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/defineProperty");Component({properties:{list:{type:Array,value:[],observer:function(t){}}},attached:function(t){this.allSelect()},data:{navigationBarHeight:getApp().globalData.navigationBarHeight},methods:{clickMask:function(t){this.triggerEvent("clickMask")},clickItem:function(e){var i=e.currentTarget.dataset,a=i.index,n=(i.item.type,this.data.list),c="list[".concat(a,"].checked"),r=n[a],s=!r.checked;if(getApp().ah_stat().Event.stat("evt","click","selection_more_list","条件筛选-".concat(r.name)),this.setData(t({},c,s)),0==a)return n.forEach((function(t,e){e>=1&&(t.checked=s)})),void this.setData({list:n});this.allSelect()},allSelect:function(t){var e=this.data.list.filter((function(t,e){return e>=1})).every((function(t){return t.checked}));this.setData({"list[0].checked":e})},checkAll:function(){var t=this.data.list;t.map((function(t){return t.checked=!0,t})),this.setData({list:t})},define:function(t){var e=this.data.list.filter((function(t,e){return e>=1}));this.triggerEvent("define",e)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter/components/popup-top/index.js'});require("tool-package/pages/filter/components/popup-top/index.js");$gwx10_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_31 || [];
function gz$gwx10_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isScrollTop']]])
Z([[7],[3,'isScrollTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_31=true;
var x=['./tool-package/pages/filter/components/touch-top/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_31_1()
var cOI=_v()
_(r,cOI)
if(_oz(z,0,e,s,gg)){cOI.wxVkey=1
}
var oPI=_v()
_(r,oPI)
if(_oz(z,1,e,s,gg)){oPI.wxVkey=1
}
cOI.wxXCkey=1
oPI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/components/touch-top/index.wxml'] = [$gwx10_XC_31, './tool-package/pages/filter/components/touch-top/index.wxml'];else __wxAppCode__['tool-package/pages/filter/components/touch-top/index.wxml'] = $gwx10_XC_31( './tool-package/pages/filter/components/touch-top/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/components/touch-top/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/components/touch-top/index.js";define("tool-package/pages/filter/components/touch-top/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isScrollTop:{type:Boolean,observer:function(e){}},chooseThisNumber:{type:Number},chooseOtherNumber:{type:Number}},attached:function(e){},data:{},methods:{goFilterIndex:function(){this.triggerEvent("goNext","")},goBackTop:function(){this.triggerEvent("goTop","")}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/filter/components/touch-top/index.js'});require("tool-package/pages/filter/components/touch-top/index.js");$gwx10_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_32 || [];
function gz$gwx10_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hole-box'])
Z([1,true])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'全部车源'])
Z([3,'onScroll'])
Z([3,'reachScrollBottom'])
Z([3,'scroll-main-content'])
Z([1,100])
Z([[7],[3,'topNum']])
Z(z[1])
Z([3,'page__wrap'])
Z([3,'pindex'])
Z([3,'item'])
Z([[7],[3,'newToplistTest']])
Z([3,'index'])
Z([3,'filterChangeClick'])
Z([3,'openPopup'])
Z([3,'openSlider'])
Z([[7],[3,'condition']])
Z([[7],[3,'item']])
Z([[7],[3,'pageid']])
Z([3,'goFilterIndex'])
Z([3,'goBackTop'])
Z([[7],[3,'chooseOtherNumber']])
Z([[7],[3,'chooseThisNumber']])
Z([[7],[3,'isScrollTop']])
Z([3,'flex: 1;height: 64rpx;'])
Z([3,'page__main'])
Z([[7],[3,'scrollTop']])
Z([3,'itemIndex'])
Z([[7],[3,'dataList']])
Z([3,'id'])
Z([3,'clickSeries'])
Z([3,'list-series__item_all'])
Z([[7],[3,'itemIndex']])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'seriesId']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'adseries']],[3,'seriesid']],[[6],[[7],[3,'item']],[3,'id']]],[[7],[3,'thisHide']]])
Z([3,'inquiryTap'])
Z(z[19])
Z(z[20])
Z([[7],[3,'showMonth']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'!'],[[6],[[7],[3,'dataList']],[3,'length']]]])
Z([3,'未找到符合条件的车系'])
Z([[2,'>'],[[6],[[7],[3,'dataList']],[3,'length']],[1,5]])
Z([[7],[3,'pageEnd']])
Z([[7],[3,'showMoreSelect']])
Z([3,'clickMask'])
Z([3,'clickDefine'])
Z([3,'popup'])
Z([[7],[3,'isfirst']])
Z([[7],[3,'moreSelectList']])
Z([[7],[3,'showSlider']])
Z([3,'catchtouchmove'])
Z([3,'slider__range'])
Z([3,'closeSlider'])
Z([3,'slider-box'])
Z([a,[3,'padding-top: '],[[2,'+'],[[7],[3,'navigationBarHeight']],[1,72]],[3,'px;']])
Z([3,'preventClick'])
Z([3,'slider-box-container'])
Z([3,'priceChange'])
Z([[7],[3,'sliderValue']])
Z([[7],[3,'renderValues']])
Z([[6],[[7],[3,'dataList']],[3,'length']])
Z([3,'appInquiry'])
Z([3,'wx_official_r,wx_channels_g,wx_private_c'])
Z([3,'homeInquiry'])
Z([3,'6000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_32=true;
var x=['./tool-package/pages/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_32_1()
var tSI=_n('view')
_rz(z,tSI,'class',0,e,s,gg)
var eTI=_mz(z,'app-navigation',['back',1,'background',1,'home',2,'title',3],[],e,s,gg)
_(tSI,eTI)
var bUI=_mz(z,'scroll-view',['bindscroll',5,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var oXI=_n('view')
_rz(z,oXI,'class',11,e,s,gg)
var fYI=_v()
_(oXI,fYI)
var cZI=function(o2I,h1I,c3I,gg){
var l5I=_mz(z,'filter-item',['bind:change',16,'bind:popupTop',1,'bind:slider',2,'condition',3,'itemData',4,'pageid',5],[],o2I,h1I,gg)
_(c3I,l5I)
return c3I
}
fYI.wxXCkey=4
_2z(z,14,cZI,e,s,gg,fYI,'item','pindex','index')
var a6I=_mz(z,'touch-top',['bind:goNext',22,'bind:goTop',1,'chooseOtherNumber',2,'chooseThisNumber',3,'isScrollTop',4,'style',5],[],e,s,gg)
_(oXI,a6I)
var t7I=_mz(z,'view',['class',28,'scrollTop',1],[],e,s,gg)
var o0I=_v()
_(t7I,o0I)
var xAJ=function(fCJ,oBJ,cDJ,gg){
var oFJ=_mz(z,'view',['bindtap',33,'class',1,'data-index',2,'data-item',3,'data-seriesid',4,'hidden',5],[],fCJ,oBJ,gg)
var cGJ=_mz(z,'list-series',['bind:inquiryTap',39,'condition',1,'item',2,'showMonth',3],[],fCJ,oBJ,gg)
_(oFJ,cGJ)
_(cDJ,oFJ)
return cDJ
}
o0I.wxXCkey=4
_2z(z,31,xAJ,e,s,gg,o0I,'item','itemIndex','id')
var e8I=_v()
_(t7I,e8I)
if(_oz(z,43,e,s,gg)){e8I.wxVkey=1
var oHJ=_n('app-nodata')
_rz(z,oHJ,'text',44,e,s,gg)
_(e8I,oHJ)
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,45,e,s,gg)){b9I.wxVkey=1
var lIJ=_n('app-load-more')
_rz(z,lIJ,'loadEnd',46,e,s,gg)
_(b9I,lIJ)
}
e8I.wxXCkey=1
e8I.wxXCkey=3
b9I.wxXCkey=1
b9I.wxXCkey=3
_(oXI,t7I)
_(bUI,oXI)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,47,e,s,gg)){oVI.wxVkey=1
var aJJ=_mz(z,'popup',['bind:clickMask',48,'bind:define',1,'id',2,'isfirst',3,'list',4],[],e,s,gg)
_(oVI,aJJ)
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,53,e,s,gg)){xWI.wxVkey=1
var tKJ=_mz(z,'view',['catchtouchmove',54,'class',1],[],e,s,gg)
var eLJ=_mz(z,'view',['bindtap',56,'class',1,'style',2],[],e,s,gg)
var bMJ=_mz(z,'view',['catchtap',59,'class',1],[],e,s,gg)
var oNJ=_mz(z,'price-slider',['bind:change',61,'ranges',1,'values',2],[],e,s,gg)
_(bMJ,oNJ)
_(eLJ,bMJ)
_(tKJ,eLJ)
_(xWI,tKJ)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
xWI.wxXCkey=1
xWI.wxXCkey=3
_(tSI,bUI)
_(r,tSI)
var aRI=_v()
_(r,aRI)
if(_oz(z,64,e,s,gg)){aRI.wxVkey=1
var xOJ=_n('app-inquiry')
_rz(z,xOJ,'id',65,e,s,gg)
_(aRI,xOJ)
var oPJ=_n('app-inquiry-popup')
_rz(z,oPJ,'sceneNames',66,e,s,gg)
_(aRI,oPJ)
}
var fQJ=_mz(z,'app-inquiry-home-popup',['id',67,'zIndex',1],[],e,s,gg)
_(r,fQJ)
var cRJ=_n('app-guide-addrule')
_(r,cRJ)
var hSJ=_n('app-privacy-setting')
_rz(z,hSJ,'id',69,e,s,gg)
_(r,hSJ)
aRI.wxXCkey=1
aRI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/index.wxml'] = [$gwx10_XC_32, './tool-package/pages/filter/index.wxml'];else __wxAppCode__['tool-package/pages/filter/index.wxml'] = $gwx10_XC_32( './tool-package/pages/filter/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/index.js";define("tool-package/pages/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=u(t);if(i&&i.has(e))return i.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var s=r?Object.getOwnPropertyDescriptor(e,n):null;s&&(s.get||s.set)?Object.defineProperty(a,n,s):a[n]=e[n]}a.default=e,i&&i.set(e,a);return a}(require("../../utils/conditionData")),n=l(require("../../../requests/request")),s=l(require("../../../utils/debounce")),o=l(require("../../../service/location")),c=require("../../../utils/ImageCommon.js"),d=require("../../../service/isShowHomeInquiryPop");function l(e){return e&&e.__esModule?e:{default:e}}function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(u=function(e){return e?i:t})(e)}var h="4|127|1837|0|205517|304579";function p(e){return e.map((function(e){var i,a=e.seriesFctMinPrice,r=e.seriesFctMaxPrice,n=(e.maxPriceOff/1e4).toFixed(2),s=(e.attNum/1e4).toFixed(2),o=c.ImageCommon.ConvartImage(e.seriesImg,"180x136_q100_c42_");return i=0==a&&0==r?"暂无报价":a==r?"".concat((a/1e4).toFixed(2)):0==a||0==r?"".concat(a?(r/1e4).toFixed(2):(a/1e4).toFixed(2)):"".concat((a/1e4).toFixed(2),"-").concat((r/1e4).toFixed(2)),e.isCanInquiry=[20,30].includes(e.seriesState)||10===e.seriesState&&"暂无报价"!==i,t(t({},e),{},{price:i,showPriceOff:n,showAttNum:s,showSeriesImg:o})}))}Page({data:{changeCondition:!1,pageid:1,seriesCount:1434,initNum:0,month:"",showMonth:1,topNum:0,sliderValue:[0,100],temporarySliderValue:[0,100],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",renderValues:[0,5,10,15,20,25,40,60,80,99,100],condition:{orderid:"40"},dataList:[],pageLoading:!0,pageIndex:1,pageSize:10,pageEnd:!1,showSlider:!1,selectedBrand:[],showMoreSelect:!1,isScrollTop:!1,scrollTopDistance:0,chooseOtherNumber:0,navigationBarHeight:0,newToplistTest:r.filterDefaultHeadList,checkList:r.checkList},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_result_pv"),e.chooseNumber&&(this.data.chooseOtherNumber=e.chooseNumber),e.fueltypedetail?this.data.pageid=2:this.data.pageid=1;var i={};for(var a in e)this.data.checkList.includes(a)&&(i[a]=e[a]);i="{}"===JSON.stringify(i)?this.data.condition:Object.assign(this.data.condition,i),this.setData({pageid:this.data.pageid,condition:i,chooseOtherNumber:this.data.chooseOtherNumber,navigationBarHeight:getApp().globalData.navigationBarHeight},(function(){var e=t.getMoth();t.getSaleNumber(e),t.getSeriesData(),t.getLocationInfo()}))},onReady:function(){var e=this;wx.createSelectorQuery().select(".top-choose-filter").boundingClientRect((function(e){e.top})).exec((function(t){e.setData({scrollTopDistance:t[0].top})})),(0,d.isShowHomeInquiryPop)("filter_car")},onShow:function(){var e=this;this.data.changeCondition&&(this.data.dataList=[],this.setData({pageIndex:1},(function(){e.getSeriesData()})),this.data.changeCondition=!1)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onScroll:function(e){e.detail.scrollTop>=this.data.scrollTopDistance-this.data.navigationBarHeight?this.setData({isScrollTop:!0}):this.setData({isScrollTop:!1})},reachScrollBottom:function(e){var t=this.data,i=t.pageEnd;t.pageLoading||i||this.getSeriesData()},onPageScroll:function(e){},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",desc:"按条件搜寻您要找的车",path:"/tool-package/pages/filter/index"})},filterChangeClick:function(e){var t=this,i=e.detail;0==i.isCustomprice&&i.price&&this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]}),this.setData({condition:i}),this.data.dataList=[],this.setData({pageIndex:1},(function(){t.getSeriesData()}))},getMoth:function(){var e=new Date,t=e.getFullYear(),i=e.getMonth();return i-this.data.initNum<=0?(i=12+i-this.data.initNum,t-=1):i-=this.data.initNum,i=i<10?"0".concat(i):i,"".concat(t,"-").concat(i)},getSaleNumber:function(e){var t=this,i={month:e||this.data.month,isnewenergy:"",levels:"1,2,3,4,5,6,7,8,9,13,16,17,18,19,20,98,99,11,12",flag:!0,manutypes:""};n.default.getSeriesSaleRank({data:i}).then((function(e){if(-1===e.returncode)return t.data.initNum=t.data.initNum+1,t.getSaleNumber(t.getMoth()),!1;0==e.returncode&&(t.data.month=i.month,t.data.showMonth=t.data.month.split("-")[1],t.data.showMonth=t.data.showMonth.replace(/\b(0+)/gi,""),t.setData({month:t.data.month,showMonth:t.data.showMonth}))}))},openSlider:function(e){this.setData({showSlider:!0})},sureSlider:function(e){var t=this;this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:this.data.temporarySliderValue}),this.data.sliderValue[0]<=1&&this.data.sliderValue[1]>99?(this.data.condition.isCustomprice=0,this.data.condition.price="-1"):(this.data.condition.price=this.data.sliderValue[0]+"_"+this.data.sliderValue[1],this.data.condition.isCustomprice=1),this.data.dataList=[],this.setData({condition:this.data.condition,pageIndex:1},(function(){t.closeSlider(),t.getSeriesData()}))},openPopup:function(e){var t=e.detail;this.setData({moreSelectList:t.list,showMoreSelect:!0})},getLocationInfo:function(){var e=this;return a(i().mark((function t(){var a;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.default.getArea();case 2:a=t.sent,e.data.cityInfo=a,e.setData({cityInfo:a});case 5:case"end":return t.stop()}}),t)})))()},clickSeries:function(e){var t=e.currentTarget.dataset.seriesid;getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_series_click",{pageid:this.data.pageid,seriesid:t}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},getSeriesData:function(r){var s=this;return a(i().mark((function a(){var r,o,c,d,l,u,h,g,f,m,S;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:for(u in r=s.data,o=r.pageIndex,c=r.pageSize,d=r.dataList,1==(l=t({},s.data.condition)).isCustomprice&&l.price&&-1!=l.price&&100==l.price.split("_")[1]&&(l.price=l.price.split("_")[0]+"_80000000"),delete l.isCustomprice,l)"-1"==l[u]&&delete l[u];return(h=s.data.selectedBrand.map((function(e){return e.value}))).length>0&&(l.brandid=h.toString()),g=t(t({},l),{},{pageindex:o,pagesize:s.data.pageSize}),0!==d.length&&s.setData({pageLoading:!0}),i.prev=9,i.next=12,n.default.getSeriesItemsByCondtionNew({data:g});case 12:0==(f=i.sent).returncode?(m=f.result.result.seriesGroupList,s.data.seriesCount=f.result.result.seriescount,S=p(m),s.setData({seriesCount:s.data.seriesCount,dataList:[].concat(e(d),e(S)),pageEnd:S.length<c,pageIndex:S.length<c?o:o+1},(function(){s.carObserverInquiry()}))):s.setData({dataList:[],pageIndex:o}),i.next=19;break;case 16:i.prev=16,i.t0=i.catch(9),s.setData({dataList:[],pageIndex:o});case 19:s.setData({pageLoading:!1});case 20:case"end":return i.stop()}}),a,null,[[9,16]])})))()},clickDefine:function(e){var i=this,a=e.detail,r=a[0].serviceKey,n=t({},this.data.condition);n[r]&&-1!=n[r]||(n[r]=[],a.forEach((function(e){e.checked&&n[r].push(e.serviceindex)}))),n[r]=n[r].toString(),a.forEach((function(e){if(e.checked)e.serviceindex.split(",").length>1?-1==n[r].indexOf(e.serviceindex)&&(n[r]=n[r]+","+e.serviceindex):n[r].split(",").includes(e.serviceindex)||(n[r]=n[r]+","+e.serviceindex);else if(e.serviceindex.split(",").length>1){if(-1!=n[r].indexOf(e.serviceindex)){var t=new RegExp(e.serviceindex);n[r]=n[r].replace(t,"");var i=n[r].split(",").filter((function(e){return e}));0==i.length?n[r]="-1":n[r]=i.toString()}}else if(n[r].split(",").includes(e.serviceindex)){n[r]=n[r].split(",");var a=n[r].indexOf(e.serviceindex);n[r].splice(a,1),n[r].length>0?n[r]=n[r].toString():n[r]="-1"}})),this.data.dataList=[],this.setData({condition:n,showMoreSelect:!1,pageIndex:1},(function(){i.getSeriesData()}))},clickMask:function(e){this.setData({condition:this.data.condition,showMoreSelect:!1})},closeSlider:function(){0!=this.data.condition.isCustomprice&&this.data.condition.isCustomprice||this.setData({sliderShowPrice:"不限价格",sliderValue:[0,100]}),this.setData({temporarySliderShowPrice:this.data.sliderShowPrice,temporarySliderValue:this.data.sliderValue,showSlider:!1})},priceChange:function(e){e.detail[0]<=1&&100==e.detail[1]?this.data.temporarySliderShowPrice="不限价格":e.detail[0]>1&&100==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<100?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<100&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以下"),this.setData({temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},goFilterIndex:function(){getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:4});var e=this.data.condition,t=[];for(var i in e)t.push(i+"="+e[i]);e=t.join("&"),wx.navigateTo({url:"../filter-select/index?".concat(e,"&selectedBrand=").concat(JSON.stringify(this.data.selectedBrand))})},goBackTop:function(){getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:4}),this.setData({topNum:0})},resetCondition:function(){var e=this;getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:5}),this.data.dataList=[],this.setData({condition:{levelid:"-1",price:"-1",orderid:"40"},chooseOtherNumber:0,topNum:0,pageIndex:1,selectedBrand:[],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]},(function(){e.getSeriesData()}))},carObserverInquiry:function(){this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({bottom:0}).observe(".list-series__item_all",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,i=t.index,a=t.item;a.isCanInquiry&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:h,position:i||0,seriesid:a.seriesId})}}))},inquiryTap:(0,s.default)((function(e){var t=e.detail,i=t.index,a=t.item;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:h,seriesid:a.seriesId,position:i}),getApp().inquiry({seriesid:a.seriesId,linkid:h})}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter/index.js'});require("tool-package/pages/filter/index.js");$gwx10_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_33 || [];
function gz$gwx10_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindScrollToLower'])
Z([3,'page-main'])
Z([3,'80'])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'hotBrandList']],[3,'length']],[1,0]])
Z([3,'hotBrandTap'])
Z([3,'scrollIntoView'])
Z([[7],[3,'hotBrandList']])
Z([[2,'&&'],[[6],[[7],[3,'recommendData']],[3,'isEnd']],[[2,'==='],[[6],[[6],[[7],[3,'recommendData']],[3,'pageList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'recommendData']],[3,'pageList']])
Z([3,'index'])
Z([3,'toDetail'])
Z([[7],[3,'item']])
Z(z[13])
Z([[6],[[7],[3,'recommendData']],[3,'isEnd']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_33=true;
var x=['./tool-package/pages/finance-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_33_1()
var cUJ=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'lowerThreshold',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,5,e,s,gg)){oVJ.wxVkey=1
var aXJ=_mz(z,'brand-box',['bind:brandTap',6,'id',1,'list',2],[],e,s,gg)
_(oVJ,aXJ)
}
var lWJ=_v()
_(cUJ,lWJ)
if(_oz(z,9,e,s,gg)){lWJ.wxVkey=1
var tYJ=_n('list-nodata')
_(lWJ,tYJ)
}
var eZJ=_v()
_(cUJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_mz(z,'finance-box',['bindtap',12,'data-item',1,'itemdata',2],[],x3J,o2J,gg)
_(o4J,c6J)
return o4J
}
eZJ.wxXCkey=4
_2z(z,10,b1J,e,s,gg,eZJ,'item','index','index')
var h7J=_n('list-loading')
_rz(z,h7J,'isEnd',15,e,s,gg)
_(cUJ,h7J)
oVJ.wxXCkey=1
oVJ.wxXCkey=3
lWJ.wxXCkey=1
lWJ.wxXCkey=3
_(r,cUJ)
var o8J=_n('app-privacy-setting')
_rz(z,o8J,'id',16,e,s,gg)
_(r,o8J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance-list/index.wxml'] = [$gwx10_XC_33, './tool-package/pages/finance-list/index.wxml'];else __wxAppCode__['tool-package/pages/finance-list/index.wxml'] = $gwx10_XC_33( './tool-package/pages/finance-list/index.wxml' );
	;__wxRoute = "tool-package/pages/finance-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance-list/index.js";define("tool-package/pages/finance-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),i=s(require("../../../utils/debounce.js")),o=s(require("../../../utils/util.js")),c=s(require("../../../service/location"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{pageHeight:"",scrollIntoView:"",hotBrandList:[],filterItems1:[],filterItems2:[],moreData:{title:"更多推荐",linkUrl:"https://m.mall.autohome.com.cn/wowfe/zulin/list"},recommendData:{isLoading:!1,isEnd:!1,pageIndex:1,pageSize:20,pageList:[]}},onLoad:function(e){this.getLocation()},onShow:function(){var e=this;c.default.getArea().then((function(t){e.setData({cityInfo:t},(function(){var t=e.data,a=t.currentName,n=t.hotBrandList,r=t.filterItems1,i=t.filterItems2;if(e.__loaded&&"finance"===a){var o=n.length,c=r.length,s=i.length;0===o&&e.getFilterData("zhizu_home_page_brand"),c*s==0&&e.getFilterData("zhizu_home_page_hot_keyword")}}))}))},getFinanceInfo:function(e){var t=this;return n(a().mark((function n(){return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e&&"finance"===e){a.next=2;break}return a.abrupt("return");case 2:return a.next=4,t.getFilterData("zhizu_home_page_brand");case 4:return a.next=6,t.getFilterData("zhizu_home_page_hot_keyword");case 6:return a.next=8,t.getRecommendList(0);case 8:t.__loaded=!0;case 9:case"end":return a.stop()}}),n)})))()},changeCity:function(e){var t=this;return n(a().mark((function n(){var r,i,o,c,s,u,l,d;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.data,i=r.hotBrandList,o=r.filterItems1,c=r.filterItems2,s=r.moreData,t.setData({"moreData.linkUrl":"".concat(s.linkUrl,"?cityId=").concat(e.cityid)}),u=i.length,l=o.length,d=c.length,u*l*d!=0){a.next=7;break}return a.abrupt("return");case 7:return a.next=9,t.getFilterData("zhizu_home_page_brand");case 9:return a.next=11,t.getFilterData("zhizu_home_page_hot_keyword");case 11:return a.next=13,t.getRecommendList(0);case 13:t.setData({scrollIntoView:"scrollIntoView"});case 14:case"end":return a.stop()}}),n)})))()},bindScrollToLower:function(){this.getRecommendList(1)},getFilterData:function(e){var i=this;return n(a().mark((function n(){var o,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return o=i.data.cityInfo,console.log(o),a.prev=2,a.next=5,r.default.getFinanceZhizuApi({data:{cityId:o.cityid,urltype:"getLocation",accessType:"M",location:e}});case 5:0===(c=a.sent).returncode&&("zhizu_home_page_brand"===e&&(console.log("热门品牌",c.result),i.setData({hotBrandList:c.result.map((function(e){return t(t({},e),{},{name:e.title,logo:e.imgUrl})}))})),"zhizu_home_page_hot_keyword"===e&&(console.log("关键词",c.result),i.setData({filterItems1:c.result.slice(0,4),filterItems2:c.result.slice(4,7)}))),a.next=12;break;case 9:a.prev=9,a.t0=a.catch(2),console.log("错误：",a.t0);case 12:case"end":return a.stop()}}),n,null,[[2,9]])})))()},getLocation:function(e){var t=this;c.default.getArea().then((function(e){t.setData({cityInfo:e},(function(){t.getFinanceInfo("finance")}))}))},getRecommendList:function(t){var i=this;return n(a().mark((function n(){var o,c,s,u,l,d,g,m,p,f,h;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(o=i.data,c=o.cityInfo.cityid,s=o.recommendData,u=s.isLoading,l=s.isEnd,d=s.pageIndex,g=s.pageSize,m=s.pageList,!u&&!l){a.next=4;break}return console.log("正在加载 或 已经加载完了"),a.abrupt("return");case 4:return 0===t&&(d=1,m=[]),i.setData({"recommendData.isLoading":!0}),p={data:{_appid:"mall",urltype:"list",cityId:c,pageIndex:d,pageSize:g}},a.prev=7,a.next=10,r.default.getFinanceZhizuApi(p);case 10:if(0!==(f=a.sent).returncode||!f.result||!f.result.list.length){a.next=17;break}h=f.result.list.length<g,(f.result.list||[]).map((function(e){return e.productPriceStr=(e.productPrice/1e4).toFixed(2),e})),i.setData({"recommendData.pageList":[].concat(e(m),e(f.result.list)),"recommendData.pageIndex":h?d:d+1,"recommendData.isLoading":!1,"recommendData.isEnd":h}),a.next=18;break;case 17:throw f;case 18:a.next=24;break;case 20:a.prev=20,a.t0=a.catch(7),console.error("推荐数据",a.t0),i.setData({"recommendData.isLoading":!1,"recommendData.isEnd":!0});case 24:case"end":return a.stop()}}),n,null,[[7,20]])})))()},hotBrandTap:(0,i.default)((function(e){var t=e.detail;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))})}),300),tapFilter:(0,i.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))})}),300),toDetail:(0,i.default)((function(e){var t=e.currentTarget.dataset.item,a=o.default.setQueryParam({objectid:t.itemId,seriesid:t.seriesId,specid:t.specId,linkid:"xs_iOS_9999999999_XCXJRZZ1CSFLBYRK_0000_mj1vtTHi",loanLinkid:"xs_iOS_9999999999_XCXJRZZCDKED1CSFLBYRK_0000_Gxn5PqBl"});wx.navigateTo({url:"/tool-package/pages/finance/index".concat(a)})}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance-list/index.js'});require("tool-package/pages/finance-list/index.js");$gwx10_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_34 || [];
function gz$gwx10_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'金融用车方案'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_34=true;
var x=['./tool-package/pages/finance/advantage-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_34_1()
var o0J=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o0J)
var lAK=_n('app-privacy-setting')
_rz(z,lAK,'id',3,e,s,gg)
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/advantage-select/index.wxml'] = [$gwx10_XC_34, './tool-package/pages/finance/advantage-select/index.wxml'];else __wxAppCode__['tool-package/pages/finance/advantage-select/index.wxml'] = $gwx10_XC_34( './tool-package/pages/finance/advantage-select/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/advantage-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/advantage-select/index.js";define("tool-package/pages/finance/advantage-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../requests/request.js")),a=o(require("../../../../utils/debounce.js"));function o(e){return e&&e.__esModule?e:{default:e}}function i(e,t){var n={};return e.reduce((function(e,r){return n[r[t]]||(n[r[t]]=!0,e.push(r)),e}),[])}function u(e,t){var n=(e=e.toString()).indexOf(".");return e=-1!==n?e.substring(0,t+n+1):e.substring(0),parseFloat(e).toFixed(t)}Page({data:{itemId:0,current:0,advantageInfo:"",installmentTop:[],loanProductNameOptions:[],downPaymentOptions:[],loanPeriodsOptions:[],pickCurrent:0},onLoad:function(e){var r=this;this.setData({itemId:e.itemId,current:parseInt(e.current)},n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getDescData();case 2:case"end":return e.stop()}}),e)}))))},selectOptionclick:(0,a.default)((function(e){var t=e.currentTarget.dataset,n=t.type,r=t.item,a=t.length;if(0!==parseInt(a)){var o,i=this.data,u=i.advantageInfo,s=i.installmentTop;if("downPayment"===n){var c=s.filter((function(e){return e.downPayment===r.downPayment}));o=(c=(c=c.filter((function(e){return e.loanProductName===u.loanProductName}))).filter((function(e){return e.periods===u.periods})))[0]}if("loanPeriods"===n){var d=s.filter((function(e){return e.periods===r.periods}));o=(d=(d=d.filter((function(e){return e.loanProductName===u.loanProductName}))).filter((function(e){return e.downPayment===u.downPayment})))[0]}this.setData({advantageInfo:o})}}),300),postInfoToPrev:function(){var t=this.data,n=t.itemId,r=t.advantageInfo,a=t.installmentTop,o=getCurrentPages();if(1!==o.length){var i,u,s,c={itemId:parseInt(n),data:e(e({},r),{},{__index:(i=a,u=r,s=i.map((function(e){return JSON.stringify(e)})),s.indexOf(JSON.stringify(u)))})};o.length>1&&o[o.length-2].setData({selectAdvantageInfo:c}),o.length>2&&o[o.length-3].setData({selectAdvantageInfo:c}),wx.navigateBack()}else console.log("当前页选择的方案",r)},getDescData:function(){var a=this;return n(t().mark((function n(){var o,s,c,d,l,f,p,m,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=a.data,s=o.current,c=o.itemId,t.prev=1,t.next=4,r.default.getFinanceZhizuApi({data:{onItemDescription:1,onInstallment:1,_appid:"mall",urltype:"get",itemId:c}});case 4:if(0!==(d=t.sent).returncode||!d.result){t.next=14;break}l=(d.result.installmentTop||[]).map((function(t){return e(e({},t),{},{downPaymentStr:0===t.downPayment?0:u(t.downPayment/1e4,2)})})),f=l[s],p=i(l,"loanProductName"),m=i(l,"downPaymentPercent"),g=i(l,"periods"),a.setData({advantageInfo:f,installmentTop:l,loanProductNameOptions:p,downPaymentOptions:m,loanPeriodsOptions:g},(function(){var e=p.map((function(e){return e.loanProductName})).indexOf(f.loanProductName);a.setData({pickCurrent:e})})),t.next=15;break;case 14:throw d;case 15:t.next=20;break;case 17:t.prev=17,t.t0=t.catch(1),console.error("方案详情",t.t0);case 20:case"end":return t.stop()}}),n,null,[[1,17]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/advantage-select/index.js'});require("tool-package/pages/finance/advantage-select/index.js");$gwx10_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_35 || [];
function gz$gwx10_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'1成首付'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'382'])
Z([[7],[3,'programmeInfo']])
Z([3,'toSelectCity'])
Z([3,'inquiryHideClick'])
Z([[7],[3,'buyCarCity']])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'linkid']])
Z([3,'14'])
Z([[7],[3,'popupShow']])
Z([[7],[3,'specInfo']])
Z([3,'留下手机号，商家第一时间为您报价'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_35=true;
var x=['./tool-package/pages/finance/advantage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_35_1()
var tCK=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,tCK)
var eDK=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,eDK)
var bEK=_mz(z,'finance-popup',['activityType',6,'advantage',1,'bind:city',2,'bind:close',3,'buyCity',4,'cityInfo',5,'linkid',6,'originType',7,'show',8,'specInfo',9,'subTitle',10],[],e,s,gg)
_(r,bEK)
var oFK=_n('app-privacy-setting')
_rz(z,oFK,'id',17,e,s,gg)
_(r,oFK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/advantage/index.wxml'] = [$gwx10_XC_35, './tool-package/pages/finance/advantage/index.wxml'];else __wxAppCode__['tool-package/pages/finance/advantage/index.wxml'] = $gwx10_XC_35( './tool-package/pages/finance/advantage/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/advantage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/advantage/index.js";define("tool-package/pages/finance/advantage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../../../service/location.js")),n=c(require("../../../../requests/request.js")),i=c(require("../../../../utils/debounce.js")),s=c(require("../../../../utils/util.js"));function c(e){return e&&e.__esModule?e:{default:e}}var o=getApp().AH_STAT;function d(e){var t=[];return e.replace(/<img [^>]*src=['"]([^'"]+)[^>]*>/g,(function(e,r){t.push(r)})),t}function u(e,t){var r=(e=e.toString()).indexOf(".");return e=-1!==r?e.substring(0,t+r+1):e.substring(0),parseFloat(e).toFixed(t)}Page({data:{networkAwait:!0,networkFailed:!1,popupShow:!1,linkid:"",objectId:0,providerId:0,itemId:0,current:0,cityInfo:{cityId:0,cityName:""},specInfo:{brandId:0,seriesId:0,specId:0},buyCarCity:{cityId:0,cityName:"",citys:[],pickCityList:[]},programmeInfo:"",installmentTop:[],advantageList:[],mDescription:"",descImageList:[],selectedCity:"",selectAdvantageInfo:""},onLoad:function(e){var a=this;o.Event.stat("evt","pv","auto_10%_down_payment_details_pv",{seriesid:parseInt(e.seriesId),specid:parseInt(e.specId),objectid:parseInt(e.providerId)}),this.setData({linkid:e.linkid,objectId:parseInt(e.objectid),providerId:parseInt(e.providerId),itemId:parseInt(e.itemId),current:parseInt(e.current),"specInfo.brandId":parseInt(e.brandId),"specInfo.seriesId":parseInt(e.seriesId),"specInfo.specId":parseInt(e.specId),"buyCarCity.cityId":parseInt(e.cityid),"buyCarCity.cityName":e.cityname,advantageList:[{providerId:parseInt(e.providerId)}]},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getBaseData();case 2:return e.next=4,a.getInquiryCitys();case 4:return e.next=6,a.getLocation();case 6:case"end":return e.stop()}}),e)}))))},onReady:function(){},onShow:function(){var t=this.data,r=t.buyCarCity,a=t.providerId,n=t.selectedCity,i=t.selectAdvantageInfo;n&&(r.cityId!==n.cityid&&this.setData({buyCarCity:e(e({},r),{},{cityId:n.cityid,cityName:n.cityname})}),this.data.selectedCity=""),i&&(this.setData({programmeInfo:e({providerId:a},i.data)}),this.data.selectAdvantageInfo="")},selectProduct:(0,i.default)((function(){var e=this.data,t=e.current,r=e.objectId,a=e.itemId,n=s.default.setQueryParam({objectid:r,itemId:a,current:t});wx.navigateTo({url:"/tool-package/pages/finance/advantage-select/index".concat(n)})}),300),inquiryShowClick:(0,i.default)((function(){this.setData({popupShow:!0})}),300),inquiryHideClick:(0,i.default)((function(){this.setData({popupShow:!1})}),300),toSelectCity:(0,i.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index?sendname=finance"})}),300),getBaseData:function(){var a=this;return r(t().mark((function r(){var i,s,c,o,p,l,I,y,f,m,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.data,s=i.itemId,c=i.current,o=i.providerId,t.prev=1,t.next=4,n.default.getFinanceZhizuApi({data:{onItemDescription:1,onInstallment:1,_appid:"mall",urltype:"get",itemId:s}});case 4:if(0!==(p=t.sent).returncode){t.next=12;break}l=p.result,I=l.shopName,y=l.shopLogo,f=l.installmentTop,m=l.itemDescription.mDescription,console.log("installmentTop",f),v=(f||[]).map((function(t){return e(e({},t),{},{downPaymentStr:0===t.downPayment?0:u(t.downPayment/1e4,2)})})),a.setData({programmeInfo:e({providerId:o},v[c]),shopName:I,shopLogo:y,mDescription:m||"",descImageList:d(m||""),networkAwait:!1}),t.next=13;break;case 12:throw p;case 13:t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),console.error("详情",t.t0);case 18:case"end":return t.stop()}}),r,null,[[1,15]])})))()},getInquiryCitys:function(){var e=this;return r(t().mark((function r(){var a,i,s,c,o,d,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.itemId,s=a.buyCarCity.cityId,t.prev=1,t.next=4,n.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"getSellStore",itemId:i,cityId:s}});case 4:if(0!==(c=t.sent).returncode){t.next=12;break}o=c.result.list,d=o.filter((function(e){return e.itemId===i}))[0],u=d.pickCityList,e.setData({"buyCarCity.pickCityList":u}),t.next=13;break;case 12:throw c;case 13:t.next=19;break;case 15:t.prev=15,t.t0=t.catch(1),console.log("获取基础信息【商品详情】",t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 19:case"end":return t.stop()}}),r,null,[[1,15]])})))()},getLocation:function(){var e=this;return r(t().mark((function r(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getArea();case 3:n=t.sent,e.setData({cityInfo:{provinceId:parseInt(n.provinceid),cityId:parseInt(n.cityid),cityName:n.cityname}}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),r,null,[[0,7]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/advantage/index.js'});require("tool-package/pages/finance/advantage/index.js");$gwx10_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_36 || [];
function gz$gwx10_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([[6],[[7],[3,'navData']],[3,'color']])
Z(z[0])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[6],[[7],[3,'navData']],[3,'title']])
Z([3,'onScroll'])
Z([3,'pageScroll'])
Z([[7],[3,'scrollIntoTop']])
Z([[2,'!'],[[7],[3,'popupShow']]])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'main-scroll'])
Z([3,'programmeView'])
Z([[2,'>'],[[6],[[7],[3,'advantageList']],[3,'length']],[1,0]])
Z(z[15])
Z([3,'advantageView'])
Z([[7],[3,'productAdvantageInfo']])
Z(z[18])
Z([3,'model__infos'])
Z([[7],[3,'specConfigs']])
Z([3,'index'])
Z([[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z(z[21])
Z(z[22])
Z([[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,1]])
Z([[2,'?:'],[[6],[[7],[3,'advantage']],[3,'providerId']],[1,383],[1,380]])
Z([[7],[3,'advantage']])
Z([[7],[3,'advantageList']])
Z([3,'toSelectCity'])
Z([3,'inquiryHideClick'])
Z([[7],[3,'buyCarCity']])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'linkid']])
Z([3,'24'])
Z([[7],[3,'popupShow']])
Z([[7],[3,'specInfo']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_36=true;
var x=['./tool-package/pages/finance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_36_1()
var oHK=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oHK)
var fIK=_mz(z,'scroll-view',['bindscroll',6,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var cJK=_mz(z,'page-loading',['bind:reload',10,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(fIK,cJK)
var hKK=_n('view')
_rz(z,hKK,'class',13,e,s,gg)
var oLK=_n('view')
_rz(z,oLK,'id',14,e,s,gg)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,15,e,s,gg)){cMK.wxVkey=1
}
var oNK=_v()
_(oLK,oNK)
if(_oz(z,16,e,s,gg)){oNK.wxVkey=1
}
cMK.wxXCkey=1
oNK.wxXCkey=1
_(hKK,oLK)
var lOK=_n('view')
_rz(z,lOK,'id',17,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,18,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,19,e,s,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(hKK,lOK)
var eRK=_n('view')
_rz(z,eRK,'class',20,e,s,gg)
var bSK=_v()
_(eRK,bSK)
var oTK=function(oVK,xUK,fWK,gg){
var hYK=_v()
_(fWK,hYK)
if(_oz(z,23,oVK,xUK,gg)){hYK.wxVkey=1
}
hYK.wxXCkey=1
return fWK
}
bSK.wxXCkey=2
_2z(z,21,oTK,e,s,gg,bSK,'item','index','index')
var oZK=_v()
_(eRK,oZK)
var c1K=function(l3K,o2K,a4K,gg){
var e6K=_v()
_(a4K,e6K)
if(_oz(z,26,l3K,o2K,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
return a4K
}
oZK.wxXCkey=2
_2z(z,24,c1K,e,s,gg,oZK,'item','index','index')
_(hKK,eRK)
var b7K=_n('finance-steps')
_(hKK,b7K)
var o8K=_n('finance-qa')
_(hKK,o8K)
_(fIK,hKK)
_(r,fIK)
var x9K=_mz(z,'finance-popup',['activityType',27,'advantage',1,'advantageList',2,'bind:city',3,'bind:close',4,'buyCity',5,'cityInfo',6,'linkid',7,'originType',8,'show',9,'specInfo',10],[],e,s,gg)
_(r,x9K)
var o0K=_n('app-privacy-setting')
_rz(z,o0K,'id',38,e,s,gg)
_(r,o0K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/index.wxml'] = [$gwx10_XC_36, './tool-package/pages/finance/index.wxml'];else __wxAppCode__['tool-package/pages/finance/index.wxml'] = $gwx10_XC_36( './tool-package/pages/finance/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/index.js";define("tool-package/pages/finance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../service/location.js")),i=o(require("../../../requests/request.js")),c=o(require("../../../utils/debounce.js")),s=o(require("../../../utils/util.js"));function o(e){return e&&e.__esModule?e:{default:e}}var d=getApp(),u=d.AH_STAT,p=d.globalData,l=p.windowWidth,f=p.navigationBarHeight,h=parseInt(88*l/750-f),g=parseInt(60*l/750-f),m=parseInt(738*l/750-f),v=[{value:"programme",text:"方案",top:0},{value:"advantage",text:"优势",top:0},{value:"model",text:"车型",top:0},{value:"process",text:"流程",top:0}];function I(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:.3,a=e/1.17*.1,n=950,r=746,i=459+.01088*e,c=.2*(i+r);return{prepayment:Math.floor(e*t/100)/100,purchaseTax:Math.floor(a),insurance:Math.floor(n+r+i+c)}}function y(e,t){var a={cityId:0,cityName:""};if(t){var n=t.map((function(e){var t=Object.keys(e)[0];return{provinceId:parseInt(t),data:e[t]}})).filter((function(t){return t.provinceId===e.provinceId}));if(n.length){var r=n[0].data.filter((function(t){return t.cityId===e.cityId}));r.length&&(a.cityId=r[0].cityId,a.cityName=r[0].cityName)}}return a}Page({__switchChangeStatus:!1,data:{networkAwait:!0,networkFailed:!1,navBaseTitle:"",navData:{title:"",theme:"white",background:"rgba(0,0,0,0)",color:"#FFFFFF"},scrollIntoTop:"",switchIsFixed:!1,switchTop:"top: ".concat(f,"px;"),switchCurrent:"programme",switchItems:JSON.parse(JSON.stringify(v)),popupShow:!1,objectId:0,linkid:"",loanLinkid:"",cityInfo:{cityId:0,cityName:""},specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:""},buyCarCity:{cityId:0,cityName:"",citys:[]},advantage:{providerId:0},advantageList:[],specConfigs:[],productAdvantageInfo:"",selectedCity:"",selectAdvantageInfo:"",reloadPage:""},onLoad:function(e){var t=this;u.Event.stat("evt","pv","auto_10%_down_payment_details_pv",e),this.setData({objectId:e.objectid,linkid:e.linkid||"xs_iOS_9999999999_XCXJRZZ1CSFMRXS_0000_FRWTHUQD",loanLinkid:e.loanLinkid||"xs_iOS_9999999999_XCXJRZZCDKEDMRXS_0000_2sW3fIoQ","specInfo.seriesId":e.seriesid||0,"specInfo.specId":e.specid||0},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getLocation();case 2:return e.next=4,t.getBaseData();case 4:return e.next=6,t.getProgrammeData();case 6:return e.next=8,t.getSpecConfig();case 8:return e.next=10,t.getPageQuery();case 10:case"end":return e.stop()}}),e)}))))},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getBaseData();case 2:return t.next=4,e.getProgrammeData();case 4:return t.next=6,e.getSpecConfig();case 6:return t.next=8,e.getPageQuery();case 8:case"end":return t.stop()}}),t)}))))},onReady:function(){},onShow:function(){var r=this,i=this.data,c=i.reloadPage,s=i.buyCarCity,o=i.selectedCity,d=i.advantageList,u=i.selectAdvantageInfo;if(c&&wx.redirectTo({url:c}),o&&(s.cityId!==o.cityid&&this.setData({buyCarCity:t(t({},s),{},{cityId:o.cityid,cityName:o.cityname})},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getProgrammeData();case 2:case"end":return e.stop()}}),e)})))),this.data.selectedCity=""),u){var p=d.map((function(e){return e.itemId})).indexOf(u.itemId),l="advantageList[".concat(p,"].data");this.setData(e({},l,u.data)),this.data.selectAdvantageInfo=""}},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var e=this.data,a=e.specInfo,n=e.advantageList,r=s.default.setQueryParam(t({},this.options)).replace("?","");return{title:"".concat(a.specName,"最低首付").concat(n[0].data.downPaymentStr,"万起把车开回家"),imageUrl:a.carImage,query:r}},onShareAppMessage:function(){var e=this.data,a=e.specInfo,n=e.advantageList,r=s.default.setQueryParam(t({},this.options));return getApp().globalShareAction({title:"".concat(a.specName,"最低首付").concat(n[0].data.downPaymentStr,"万起把车开回家"),path:"/tool-package/pages/finance/index".concat(r),imageUrl:a.carImage})},onScroll:function(e){var t=e.detail.scrollTop,a=this.data,n=a.navBaseTitle,r=a.switchItems,i=a.switchCurrent;if(t>50&&"white"===this.data.navData.theme&&this.setData({navData:{title:n,theme:"black",background:"#FFFFFF",color:"#000000"}}),t<=50&&"black"===this.data.navData.theme&&this.setData({navData:{title:"",theme:"white",background:"rgba(0,0,0,0)",color:"#FFFFFF"}}),t>m&&this.setData({switchIsFixed:!0}),t<m&&this.setData({switchIsFixed:!1}),!this.__switchChangeStatus){var c=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0,a=0,n=e.length;if(!n)return n;for(;a<=n;){var r=Math.floor((a+n)/2);t<e[r]?n=r-1:a=r+1}return n}(r.map((function(e){return e.top})),parseInt(t+f+h-g)),s=r[c=(c=c<=0?0:c)===r.length?r.length-1:c].value;s!=i&&this.setData({switchCurrent:s})}},getPageQuery:function(e){var t=this;return n(a().mark((function e(){var n,r;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=t.data.switchItems,r=wx.createSelectorQuery(),n.map((function(e){r.select("#".concat(e.value,"View")).boundingClientRect()})),r.exec((function(e){n=n.map((function(t,a){return t.top=e[a].top,t})),t.setData({switchItems:n})}));case 4:case"end":return e.stop()}}),e)})))()},switchTabClick:function(e){var t=this,a=e.detail,n=a.current,r=a.top;this.data.switchCurrent!==n&&(this.__switchChangeStatus=!0,this.setData({switchCurrent:n,scrollIntoTop:parseInt(r-f-h+g)},(function(){setTimeout((function(){t.__switchChangeStatus=!1}),300)})))},toSelectCity:(0,c.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index?sendname=finance"})}),300),toProgrammeDetail:(0,c.default)((function(e){var t=e.currentTarget.dataset.item,a=this.data,n=a.linkid,r=a.specInfo,i=r.brandId,c=r.seriesId,o=r.specId,d=a.buyCarCity,u=d.cityId,p=d.cityName,l=s.default.setQueryParam({objectid:this.data.objectId,providerId:t.providerId,itemId:t.itemId,current:t.data.__index||0,cityid:u,cityname:p,brandId:i,seriesId:c,specId:o,linkid:n});wx.navigateTo({url:"/tool-package/pages/finance/advantage/index".concat(l)})}),300),inquiryShowClick:(0,c.default)((function(e){var t=e.currentTarget.dataset,a=t.type,n=t.item;this.setData({advantage:"item"===a?n:{providerId:0},popupShow:!0})}),300),inquiryHideClick:(0,c.default)((function(){this.setData({popupShow:!1,advantage:{providerId:0}})}),300),toLoanLimit:(0,c.default)((function(){var e=this.data,t=e.objectId,a=e.loanLinkid,n=e.cityInfo.cityId,r=e.specInfo,i=r.seriesId,c=r.specId,o=s.default.setQueryParam({objectid:t,cityid:n,seriesid:i,specid:c,linkid:a});wx.navigateTo({url:"/tool-package/pages/finance/loan-limit/index".concat(o)})}),300),toSpecConfig:(0,c.default)((function(){var e=this.data.specInfo,t=e.seriesId,a=e.specId;wx.navigateTo({url:"/car-package/pages/spec-config/index?seriesid=".concat(t,"&specid=").concat(a,"&state=0&noinquiry=true")})}),300),getLocation:function(){var e=this;return n(a().mark((function t(){var n;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.getArea();case 3:n=t.sent,e.setData({cityInfo:{provinceId:parseInt(n.provinceid),cityId:parseInt(n.cityid),cityName:n.cityname}}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),t,null,[[0,7]])})))()},getBaseData:function(){var e=this;return n(a().mark((function n(){var r,c,s,o,d,u,p,l,f,h,g,m,v,I,w,x,b,k,C;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=e.data,c=r.objectId,s=r.specInfo,o=r.cityInfo,a.prev=1,a.next=4,i.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"itemBaseDetail",itemId:c}});case 4:if(0!==(d=a.sent).returncode){a.next=29;break}if(u=d.result,p=u.uv,l=u.brandId,f=u.brandName,h=u.seriesid,g=u.seriesName,m=u.specId,v=u.specName,I=u.productPrice,w=u.citys,x=p,!parseInt(m)){a.next=24;break}return a.prev=9,a.next=12,i.default.getSpecInfoquick({data:{specid:s.specId||m}});case 12:if(0!==(b=a.sent).returncode){a.next=18;break}k=b.result,s.carImage=k.seriesinfo.transparentphone,a.next=19;break;case 18:throw b;case 19:a.next=24;break;case 21:a.prev=21,a.t0=a.catch(9),console.log("获取车型信息");case 24:x>1e4&&(x="".concat((p/1e4).toFixed(2),"万")),C=y(o,w),e.setData({navBaseTitle:"".concat(x,"人正在关注"),specInfo:t(t({},s),{},{brandId:l,brandName:f,seriesId:h,seriesName:g,specId:m,specName:v,specOriginalPrice:I}),buyCarCity:t(t({},C),{},{citys:w||[]}),networkAwait:!1}),a.next=30;break;case 29:throw d;case 30:a.next=36;break;case 32:a.prev=32,a.t1=a.catch(1),console.log("基础信息",a.t1),e.setData({networkAwait:!1,networkFailed:!0});case 36:case"end":return a.stop()}}),n,null,[[1,32],[9,21]])})))()},getProgrammeData:function(){var e=this;return n(a().mark((function t(){var n,r,c,s,o,d,u,p,l,f,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,r=n.objectId,c=n.buyCarCity.cityId,t.prev=1,t.next=4,i.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"getSellStore",itemId:r,platformType:1,cityId:c}});case 4:if(0!==(s=t.sent).returncode){t.next=21;break}if(o=s.result,d=o.specId,u=o.list,p=o.productAdvantage,!u||!p){t.next=13;break}l=I(p.itemPrice),f=JSON.parse(JSON.stringify(v)),e.setData({switchItems:f,switchCurrent:f[0].value,advantageList:u.map((function(e){return{itemId:e.itemId,providerId:e.providerId,shopLogoUrl:e.shopLogoUrl,shopName:e.shopName,slogan:e.slogan,data:{monthlyPayment:e.minMonthPay,periods:parseInt(e.installmentNum),downPayment:e.installmentInitialAmount,downPaymentStr:e.installmentInitialAmount,downPaymentPercentStyle:"".concat(e.installmentInitialPercent,"%")}}})),productAdvantageInfo:l}),t.next=19;break;case 13:if(!d){t.next=18;break}h=v.slice(2,4),e.setData({switchItems:h,switchCurrent:h[0].value,advantageList:[],productAdvantageInfo:""}),t.next=19;break;case 18:throw s;case 19:t.next=22;break;case 21:throw s;case 22:t.next=28;break;case 24:t.prev=24,t.t0=t.catch(1),console.error("产品方案",t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 28:return t.prev=28,e.getPageQuery(),t.finish(28);case 31:case"end":return t.stop()}}),t,null,[[1,24,28,31]])})))()},getSpecConfig:function(){var e=this;return n(a().mark((function t(){var n,r,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.objectId,t.prev=1,t.next=4,i.default.getFinanceZhizuApi({data:{urltype:"specConfigAndKoubei",_appid:"mall",itemId:n}});case 4:if(0!==(r=t.sent).returncode){t.next=11;break}c=r.result.specConfigs,e.setData({specConfigs:c}),console.log("车型配置",r.result),t.next=12;break;case 11:throw r;case 12:t.next=17;break;case 14:t.prev=14,t.t0=t.catch(1),e.setData({networkAwait:!1,networkFailed:!0});case 17:case"end":return t.stop()}}),t,null,[[1,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/index.js'});require("tool-package/pages/finance/index.js");$gwx10_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_37 || [];
function gz$gwx10_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_37=true;
var x=['./tool-package/pages/finance/loan-limit-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_37_1()
var cBL=_v()
_(r,cBL)
if(_oz(z,0,e,s,gg)){cBL.wxVkey=1
}
var hCL=_n('app-privacy-setting')
_rz(z,hCL,'id',1,e,s,gg)
_(r,hCL)
cBL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/loan-limit-result/index.wxml'] = [$gwx10_XC_37, './tool-package/pages/finance/loan-limit-result/index.wxml'];else __wxAppCode__['tool-package/pages/finance/loan-limit-result/index.wxml'] = $gwx10_XC_37( './tool-package/pages/finance/loan-limit-result/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/loan-limit-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/loan-limit-result/index.js";define("tool-package/pages/finance/loan-limit-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../../requests/request.js")),n=i(require("../../../../utils/debounce.js")),r=i(require("../../../../utils/util.js"));function i(e){return e&&e.__esModule?e:{default:e}}var s=getApp().AH_STAT;Page({data:{loadStr:"",cityId:0,moreData:{title:"查看更多",linkUrl:"https://m.mall.autohome.com.cn/wowfe/zulin/list"},list:[]},onLoad:function(e){var t=this;s.Event.stat("evt","pv","auto_10%_down_payment_loan_success_pv"),this.setData({loadStr:e.loadStr,cityId:e.cityId},(function(){t.getBaseData()}))},toMore:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t.linkUrl))}),s.Event.stat("evt","click","auto_10%_down_payment_loan_success_click",{typeid:1})}),300),toDetail:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;try{s.Event.stat("evt","click","auto_10%_down_payment_loan_success_click",{typeid:0,seriesid:t.seriesId,specid:t.specId})}catch(e){}var a=getCurrentPages(),n=a.map((function(e){return e.route})),i=n.indexOf("tool-package/pages/finance/index"),c=n.indexOf("tool-package/pages/finance/loan-limit-result/index"),l=r.default.setQueryParam({objectid:t.itemId,seriesid:t.seriesId,specid:t.specId,linkid:""});i>=0&&c>i?(a[i].setData({reloadPage:"/tool-package/pages/finance/index".concat(l)}),wx.navigateBack({delta:c-i})):(a[a.length-2].setData({reloadPage:"/tool-package/pages/finance/index".concat(l)}),wx.navigateBack())}),300),getBaseData:function(){var n=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.data.cityId,e.prev=1,e.next=4,a.default.getFinanceZhizuApi({data:{_appid:"mall",urltype:"list",cityId:r}});case 4:if(0!==(i=e.sent).returncode||!i.result.list||!i.result.list.length){e.next=10;break}console.log("精选列表",i.result),n.setData({list:i.result.list.slice(0,4)}),e.next=11;break;case 10:throw i;case 11:e.next=16;break;case 13:e.prev=13,e.t0=e.catch(1),console.error("精选列表",e.t0);case 16:case"end":return e.stop()}}),t,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/loan-limit-result/index.js'});require("tool-package/pages/finance/loan-limit-result/index.js");$gwx10_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_38 || [];
function gz$gwx10_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCode']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_38=true;
var x=['./tool-package/pages/finance/loan-limit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_38_1()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
}
var oFL=_n('app-privacy-setting')
_rz(z,oFL,'id',1,e,s,gg)
_(r,oFL)
cEL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/finance/loan-limit/index.wxml'] = [$gwx10_XC_38, './tool-package/pages/finance/loan-limit/index.wxml'];else __wxAppCode__['tool-package/pages/finance/loan-limit/index.wxml'] = $gwx10_XC_38( './tool-package/pages/finance/loan-limit/index.wxml' );
	;__wxRoute = "tool-package/pages/finance/loan-limit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/finance/loan-limit/index.js";define("tool-package/pages/finance/loan-limit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../../../utils/cache/cacheutil.js")),i=d(require("../../../../requests/request.js")),r=d(require("../../../../utils/debounce.js")),s=d(require("../../../../utils/util.js")),c=require("../../../utils/finance.js"),o=require("../../../../utils/city.js"),u=require("../../../../utils/verify");function d(e){return e&&e.__esModule?e:{default:e}}var l=getApp().AH_STAT;function p(e,t,a){var n,i=0;switch(e){case 34:i=1e4;break;case 35:case 17:i=2e4}return n=.9+(t?.1:0)+(a>1?.3:0),Math.floor(i/2*36/1.075*n)}Page({data:{inquiryOptions:(0,c.getInquiryOptions)("annualIncome-insurance-buyTime-marital"),objectId:0,linkid:"",cityInfo:{cityId:0,cityName:""},specInfo:{brandId:0,brandName:"",seriesId:0,seriesName:"",specId:0,specName:""},submitName:"",submitPhone:"",selectedSpec:"",reloadPage:"",statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},onLoad:function(e){var n=this;l.Event.stat("evt","pv","auto_10%_down_payment_loan_details_pv"),this.setData({objectId:e.objectid,linkid:e.linkid||"xs_iOS_9999999999_XCXJRZZCDKEDMRXS_0000_2sW3fIoQ","specInfo.seriesId":e.seriesid||0,"specInfo.specId":e.specid||0,"cityInfo.cityId":e.cityid?parseInt(e.cityid):0,"cityInfo.cityName":e.cityid?(0,o.retrievalCity)(e.cityid).cname:""},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getBaseData();case 2:case"end":return e.stop()}}),e)}))))},onReady:function(){var e=this;n.default.get("cachekey.InquName").then((function(t){e.setData({submitName:t})})),n.default.get(n.default.USERPHONE).then((function(t){if(!t)throw n.default.remove(n.default.USERPHONE),0;e.setData({submitPhone:t})})).catch((function(t){n.default.get(n.default.InquPhone).then((function(t){t?e.setData({submitPhone:t}):e.setData({showCode:!0})})).catch((function(){e.setData({showCode:!0})}))}))},onShow:function(){var e=this,n=this.data,i=n.specInfo,r=n.selectedSpec,s=n.cityInfo,c=n.selectedCity,o=n.reloadPage;o&&wx.redirectTo({url:o}),r&&(parseInt(i.specId)!==parseInt(r.specid)&&this.setData({"specInfo.specId":r.specid},a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getBaseData();case 2:case"end":return t.stop()}}),a)})))),this.data.selectedSpec=""),c&&(s.cityId!==c.cityid&&this.setData({cityInfo:{cityId:c.cityid,cityName:c.cityname}}),this.data.selectedCity="")},selectCar:(0,r.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=zaishou"})}),300),toSelectCity:(0,r.default)((function(e){wx.navigateTo({url:"/publicPackage/pages/selectProvince/index"})}),300),submitPhoneCin:function(e){this.setData({showCode:!0,submitPhone:e.detail.value})},submitCodeCin:function(e){this.setData({codeValue:e.detail.value})},selectOptions:(0,r.default)((function(t){var a=t.currentTarget.dataset,n=a.index,i=a.item,r="inquiryOptions[".concat(n,"].current");this.setData(e({},r,i.key))}),300),checkXieyi:(0,r.default)((function(){this.setData({checkXieyi:!this.data.checkXieyi})}),300),readXieyi:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/agreed"))})}),300),readShengming:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://mj.autohome.com.cn/announcement"))})}),300),getBaseData:function(){var e=this;return a(t().mark((function a(){var n,r,s,c,o,u,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.specInfo,t.prev=1,t.next=4,i.default.getSpecInfoquick({data:{specid:n.specId}});case 4:if(0!==(r=t.sent).returncode){t.next=17;break}s=r.result,c=s.series,o=s.seriesid,u=s.specid,d=s.specname,l=s.seriesinfo,n.brandId=l.brandid,n.brandName=l.brandname,n.brandName=l.brandname,n.seriesId=o,n.seriesName=c,n.specId=u,n.specName=d,e.setData({specInfo:n}),t.next=18;break;case 17:throw r;case 18:t.next=24;break;case 20:t.prev=20,t.t0=t.catch(1),console.error("获取车型信息",t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 24:case"end":return t.stop()}}),a,null,[[1,20]])})))()},inquiryClick:(0,r.default)(function(){var e=a(t().mark((function e(a){var n,i,r,o,d,l,p,f,h,y,m,b,I,x,w,g,v;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,i=n.linkid,r=n.submitPhone,o=n.specInfo,d=o.brandId,l=o.seriesId,p=o.specId,f=n.cityInfo,h=n.checkXieyi,y=n.inquiryOptions,f.cityId){e.next=4;break}return wx.showToast({icon:"none",title:"请先选择提车城市"}),e.abrupt("return");case 4:if(!(m=s.default.regExpPhone(r))){e.next=8;break}return wx.showToast({icon:"none",title:m}),e.abrupt("return");case 8:if(!((b=y.filter((function(e){return 99===e.current}))).length>0)){e.next=12;break}return wx.showToast({icon:"none",title:b[0].errorText}),e.abrupt("return");case 12:if(!this.data.showCode||this.data.codeValue){e.next=15;break}return wx.showToast({icon:"none",title:"请输入验证码"}),e.abrupt("return");case 15:if(h){e.next=18;break}return wx.showToast({icon:"none",title:"请阅读并同意信息保护声明"}),e.abrupt("return");case 18:if(!this.data.showCode){e.next=30;break}return e.prev=19,e.next=22,(0,u.smsValidateCode)(r,this.data.codeValue);case 22:if(e.sent){e.next=26;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 26:e.next=30;break;case 28:e.prev=28,e.t0=e.catch(19);case 30:I=(0,c.getCurrentByKey)(y,"annualIncome"),x=(0,c.getCurrentByKey)(y,"insurance"),w=(0,c.getCurrentByKey)(y,"buyTime"),g=(0,c.getCurrentByKey)(y,"marital"),v={stageType:14,originType:24,activityType:381,appKey:getApp().globalData.inquiryAppKey,businessId:getApp().globalData.inquiryAppKeyId,isPrivate:0,allotSellerIdBatch:"",buyCityId:f.cityId,cityId:f.cityId,annualIncome:I,insurance:x,buyTime:w,marital:g,brandId:d,seriesId:l,specId:p,mobile:r,linkId:i},this._inquiry(v);case 36:case"end":return e.stop()}}),e,this,[[19,28]])})));return function(t){return e.apply(this,arguments)}}(),300),_inquiry:function(e){var r=this;return a(t().mark((function a(){var c,o,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.postFinanceZhizu({data:e});case 3:if(0!==(c=t.sent).code||!c.data.length){t.next=11;break}n.default.put(n.default.InquPhone,e.mobile,-1),o=p(e.annualIncome,e.insurance,e.marital),d=s.default.setQueryParam({loadStr:s.default.outputdollars(o),cityId:e.cityId}),wx.navigateTo({url:"/tool-package/pages/finance/loan-limit-result/index".concat(d)}),t.next=12;break;case 11:throw c;case 12:t.next=17;break;case 14:t.prev=14,t.t0=t.catch(0),console.error("询价逻辑",t.t0);case 17:return t.prev=17,r.setData({showCode:!1}),(0,u.clearCountDown)(r),t.finish(17);case 21:case"end":return t.stop()}}),a,null,[[0,14,17,21]])})))()},getCodeTap:function(){var e=this.data.submitPhone;if(""!=e){var t=s.default.regExpPhone(e);t?wx.showToast({icon:"none",title:t}):(0,u.smsSendCode)(this,{keyName:"codeTime",mobile:e})}else wx.showToast({icon:"none",title:"请输入手机号"})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/finance/loan-limit/index.js'});require("tool-package/pages/finance/loan-limit/index.js");$gwx10_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_39 || [];
function gz$gwx10_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-oil'])
Z([3,'优惠说明'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_39=true;
var x=['./tool-package/pages/fuelcharging/components/coupe-intro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_39_1()
var aHL=_mz(z,'pop-up',['id',0,'title',1],[],e,s,gg)
_(r,aHL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-intro/index.wxml'] = [$gwx10_XC_39, './tool-package/pages/fuelcharging/components/coupe-intro/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-intro/index.wxml'] = $gwx10_XC_39( './tool-package/pages/fuelcharging/components/coupe-intro/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/coupe-intro/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/coupe-intro/index.js";define("tool-package/pages/fuelcharging/components/coupe-intro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},oilsups:{type:Array,value:[]}},data:{list:[]},methods:{show:function(){this.selectComponent("#popup-oil").openPop()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/coupe-intro/index.js'});require("tool-package/pages/fuelcharging/components/coupe-intro/index.js");$gwx10_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_40 || [];
function gz$gwx10_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-myCoupon'])
Z([1,false])
Z([3,'优惠券'])
Z([3,'getMorePrize'])
Z([3,'prize-view'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_40=true;
var x=['./tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_40_1()
var eJL=_mz(z,'pop-up',['id',0,'showborder',1,'title',1],[],e,s,gg)
var bKL=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',3,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
var xML=function(fOL,oNL,cPL,gg){
var oRL=_v()
_(cPL,oRL)
if(_oz(z,7,fOL,oNL,gg)){oRL.wxVkey=1
}
oRL.wxXCkey=1
return cPL
}
oLL.wxXCkey=2
_2z(z,5,xML,e,s,gg,oLL,'item','index','index')
_(eJL,bKL)
_(r,eJL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'] = [$gwx10_XC_40, './tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'] = $gwx10_XC_40( './tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/coupe-pop-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/coupe-pop-list/index.js";define("tool-package/pages/fuelcharging/components/coupe-pop-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../requests/request"),s=(e=require("../../../../../service/user"))&&e.__esModule?e:{default:e};Component({properties:{show:{type:Boolean,value:!0}},data:{isLast:!1,activateId:"oil-sale-2024",list:[]},methods:{show:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),e.data.pageNo=1,e.setData({list:[]}),e.data.isLast=!1,t.next=6,e.getMorePrize();case 6:if(!(t.sent.length<=0)){t.next=11;break}return wx.hideLoading(),wx.showToast({icon:"none",title:"未找到中奖记录"}),t.abrupt("return");case 11:wx.hideLoading(),e.selectComponent("#popup-myCoupon").openPop();case 14:case"end":return t.stop()}}),t)})))()},jumpOilList:function(){wx.navigateTo({url:"/tool-package/pages/fuelcharging/index"})},viewDetail:function(e){var r=e.currentTarget.dataset.index,n=this.data.list[r];n.isopen=!n.isopen,this.setData(t({},"list[".concat(r,"]"),n))},close:function(){this.selectComponent("#popup-myCoupon").closePop()},getCoupeList:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,u){var i,o,c,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isLast){t.next=3;break}return n([]),t.abrupt("return");case 3:return t.next=6,s.default.getUser();case 6:return i=t.sent,o={data:{userId:i.userid,pageNo:e.data.pageNo,actiKey:e.data.activateId}},c=[],t.prev=9,t.next=12,(0,a.myPrizeList)(o);case 12:(p=t.sent).result&&p.result.length>0&&(p.result=p.result.map((function(e){return e.statusStr=1==e.status?"已使用":"去使用",e.isopen=!1,e})),c=p.result),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(9);case 18:n(c);case 19:case"end":return t.stop()}}),t,null,[[9,16]])})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()},getMorePrize:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,a){var s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getCoupeList();case 2:(s=t.sent).length>0?(e.setData({list:e.data.list.concat(s)}),e.data.pageNo++):e.data.isLast=!0,n(s),wx.stopPullDownRefresh();case 6:case"end":return t.stop()}}),t)})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/coupe-pop-list/index.js'});require("tool-package/pages/fuelcharging/components/coupe-pop-list/index.js");$gwx10_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_41 || [];
function gz$gwx10_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-myCoupon'])
Z([1,false])
Z([3,'中奖记录'])
Z([3,'getMorePrize'])
Z([3,'prize-view'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'jumpOilList'])
Z([3,'coupon-list'])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_41=true;
var x=['./tool-package/pages/fuelcharging/components/coupe-pop-list01/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_41_1()
var oTL=_mz(z,'pop-up',['id',0,'showborder',1,'title',1],[],e,s,gg)
var lUL=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',3,'class',1],[],e,s,gg)
var aVL=_v()
_(lUL,aVL)
var tWL=function(bYL,eXL,oZL,gg){
var o2L=_mz(z,'view',['bindtap',7,'class',1],[],bYL,eXL,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,9,bYL,eXL,gg)){f3L.wxVkey=1
}
f3L.wxXCkey=1
_(oZL,o2L)
return oZL
}
aVL.wxXCkey=2
_2z(z,5,tWL,e,s,gg,aVL,'item','index','index')
_(oTL,lUL)
_(r,oTL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list01/index.wxml'] = [$gwx10_XC_41, './tool-package/pages/fuelcharging/components/coupe-pop-list01/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list01/index.wxml'] = $gwx10_XC_41( './tool-package/pages/fuelcharging/components/coupe-pop-list01/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/coupe-pop-list01/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/coupe-pop-list01/index.js";define("tool-package/pages/fuelcharging/components/coupe-pop-list01/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../requests/request"),s=(e=require("../../../../../service/user"))&&e.__esModule?e:{default:e};Component({properties:{show:{type:Boolean,value:!0}},data:{isLast:!1,activateId:"oil-sale-2024",list:[]},methods:{show:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),e.data.pageNo=1,e.setData({list:[]}),e.data.isLast=!1,t.next=6,e.getMorePrize();case 6:if(!(t.sent.length<=0)){t.next=11;break}return wx.hideLoading(),wx.showToast({icon:"none",title:"未找到中奖记录"}),t.abrupt("return");case 11:wx.hideLoading(),e.selectComponent("#popup-myCoupon").openPop();case 14:case"end":return t.stop()}}),t)})))()},jumpOilList:function(){var e=getCurrentPages(),t=e[e.length-2];t&&"tool-package/pages/fuelcharging/index"==t.route?wx.navigateBack({delta:1}):wx.navigateTo({url:"/tool-package/pages/fuelcharging/index"})},viewDetail:function(e){var r=e.currentTarget.dataset.index,n=this.data.list[r];n.isopen=!n.isopen,this.setData(t({},"list[".concat(r,"]"),n))},close:function(){this.selectComponent("#popup-myCoupon").closePop()},getCoupeList:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,u){var i,o,c,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isLast){t.next=3;break}return n([]),t.abrupt("return");case 3:return t.next=6,s.default.getUser();case 6:return i=t.sent,o={data:{userId:i.userid,pageNo:e.data.pageNo,actiKey:e.data.activateId}},c=[],t.prev=9,t.next=12,(0,a.myPrizeList)(o);case 12:(p=t.sent).result&&p.result.length>0&&(p.result=p.result.map((function(e){return e.statusStr=1==e.status?"已使用":"去使用",e.isopen=!1,e})),c=p.result),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(9);case 18:n(c);case 19:case"end":return t.stop()}}),t,null,[[9,16]])})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()},getMorePrize:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,a){var s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getCoupeList();case 2:(s=t.sent).length>0?(e.setData({list:e.data.list.concat(s)}),e.data.pageNo++):e.data.isLast=!0,n(s),wx.stopPullDownRefresh();case 6:case"end":return t.stop()}}),t)})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/coupe-pop-list01/index.js'});require("tool-package/pages/fuelcharging/components/coupe-pop-list01/index.js");$gwx10_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_42 || [];
function gz$gwx10_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-myCoupon'])
Z([1,false])
Z([3,'优惠券'])
Z([3,'getMorePrize'])
Z([3,'prize-view'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'coupon-cont'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_42=true;
var x=['./tool-package/pages/fuelcharging/components/coupe-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_42_1()
var h5L=_mz(z,'pop-up',['id',0,'showborder',1,'title',1],[],e,s,gg)
var o6L=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',3,'class',1],[],e,s,gg)
var c7L=_v()
_(o6L,c7L)
var o8L=function(a0L,l9L,tAM,gg){
var bCM=_n('view')
_rz(z,bCM,'class',7,a0L,l9L,gg)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,8,a0L,l9L,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(bCM,xEM)
if(_oz(z,9,a0L,l9L,gg)){xEM.wxVkey=1
}
oDM.wxXCkey=1
xEM.wxXCkey=1
_(tAM,bCM)
return tAM
}
c7L.wxXCkey=2
_2z(z,5,o8L,e,s,gg,c7L,'item','index','index')
_(h5L,o6L)
_(r,h5L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-select/index.wxml'] = [$gwx10_XC_42, './tool-package/pages/fuelcharging/components/coupe-select/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-select/index.wxml'] = $gwx10_XC_42( './tool-package/pages/fuelcharging/components/coupe-select/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/coupe-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/coupe-select/index.js";define("tool-package/pages/fuelcharging/components/coupe-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../../requests/request"),(e=require("../../../../../service/user"))&&e.__esModule;Component({properties:{show:{type:Boolean,value:!0}},data:{isLast:!1,list:[]},methods:{show:function(){var e=this;return s(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.selectComponent("#popup-myCoupon").openPop();case 2:case"end":return t.stop()}}),t)})))()},viewDetail:function(e){var r=e.currentTarget.dataset.index,s=this.data.list[r];s.isopen=!s.isopen,this.setData(t({},"list[".concat(r,"]"),s))},selectItem:function(e){this.selectComponent("#popup-myCoupon").closePop();var t=e.currentTarget.dataset.index,r=this.data.list;r=r.map((function(e,r){return e.selected=0,t==r&&(e.selected=1),e})),this.triggerEvent("selectCoupe",r)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/coupe-select/index.js'});require("tool-package/pages/fuelcharging/components/coupe-select/index.js");$gwx10_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_43 || [];
function gz$gwx10_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-oil'])
Z([3,'使用须知'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_43=true;
var x=['./tool-package/pages/fuelcharging/components/oil-intro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_43_1()
var fGM=_mz(z,'pop-up',['id',0,'title',1],[],e,s,gg)
_(r,fGM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/oil-intro/index.wxml'] = [$gwx10_XC_43, './tool-package/pages/fuelcharging/components/oil-intro/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/oil-intro/index.wxml'] = $gwx10_XC_43( './tool-package/pages/fuelcharging/components/oil-intro/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/oil-intro/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/oil-intro/index.js";define("tool-package/pages/fuelcharging/components/oil-intro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},oilsups:{type:Array,value:[],observer:function(o){this.setData({list:o})}}},data:{list:[]},methods:{show:function(){this.selectComponent("#popup-oil").openPop()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/oil-intro/index.js'});require("tool-package/pages/fuelcharging/components/oil-intro/index.js");$gwx10_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_44 || [];
function gz$gwx10_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'popup-oil'])
Z([[7],[3,'station']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_44=true;
var x=['./tool-package/pages/fuelcharging/components/pay-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_44_1()
var hIM=_mz(z,'pop-up',['defineCont',0,'id',1],[],e,s,gg)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,2,e,s,gg)){oJM.wxVkey=1
}
oJM.wxXCkey=1
_(r,hIM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/pay-dialog/index.wxml'] = [$gwx10_XC_44, './tool-package/pages/fuelcharging/components/pay-dialog/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/pay-dialog/index.wxml'] = $gwx10_XC_44( './tool-package/pages/fuelcharging/components/pay-dialog/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/pay-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/pay-dialog/index.js";define("tool-package/pages/fuelcharging/components/pay-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},station:{type:Object,value:null}},data:{},methods:{show:function(){this.selectComponent("#popup-oil").openPop()},close:function(){this.selectComponent("#popup-oil").closePop()},success:function(){this.triggerEvent("success"),this.close()},navigate:function(){this.triggerEvent("navigate")}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/pay-dialog/index.js'});require("tool-package/pages/fuelcharging/components/pay-dialog/index.js");$gwx10_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_45 || [];
function gz$gwx10_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-intro'])
Z([1,false])
Z([3,'活动规则'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_45=true;
var x=['./tool-package/pages/fuelcharging/components/seckill-intro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_45_1()
var oLM=_mz(z,'pop-up',['id',0,'showborder',1,'title',1],[],e,s,gg)
_(r,oLM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/seckill-intro/index.wxml'] = [$gwx10_XC_45, './tool-package/pages/fuelcharging/components/seckill-intro/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/seckill-intro/index.wxml'] = $gwx10_XC_45( './tool-package/pages/fuelcharging/components/seckill-intro/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/seckill-intro/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/seckill-intro/index.js";define("tool-package/pages/fuelcharging/components/seckill-intro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0}},data:{list:[]},methods:{show:function(){this.selectComponent("#popup-intro").openPop()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/seckill-intro/index.js'});require("tool-package/pages/fuelcharging/components/seckill-intro/index.js");$gwx10_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_46 || [];
function gz$gwx10_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'popup-step'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_46=true;
var x=['./tool-package/pages/fuelcharging/components/seckill-step/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_46_1()
var aNM=_mz(z,'pop-up',['defineCont',0,'id',1],[],e,s,gg)
_(r,aNM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/seckill-step/index.wxml'] = [$gwx10_XC_46, './tool-package/pages/fuelcharging/components/seckill-step/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/seckill-step/index.wxml'] = $gwx10_XC_46( './tool-package/pages/fuelcharging/components/seckill-step/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/seckill-step/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/seckill-step/index.js";define("tool-package/pages/fuelcharging/components/seckill-step/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0}},data:{step:1,rewardPop:null},methods:{show:function(){this.selectComponent("#popup-step").openPop()},close:function(){this.selectComponent("#popup-step").closePop()},navigate:function(){var e=getCurrentPages(),t=e[e.length-2];t&&"tool-package/pages/fuelcharging/index"==t.route?wx.navigateBack({delta:1}):wx.navigateTo({url:"/tool-package/pages/fuelcharging/index"})},subscribe:function(){this.close(),this.triggerEvent("subscribeme")}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/seckill-step/index.js'});require("tool-package/pages/fuelcharging/components/seckill-step/index.js");$gwx10_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_47 || [];
function gz$gwx10_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([3,'popup-oil'])
Z([3,'选择油枪号'])
Z([[2,'>'],[[6],[[7],[3,'guns']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_47=true;
var x=['./tool-package/pages/fuelcharging/components/select-oil/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_47_1()
var ePM=_mz(z,'pop-up',['bind:close',0,'id',1,'title',1],[],e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,3,e,s,gg)){bQM.wxVkey=1
}
bQM.wxXCkey=1
_(r,ePM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/select-oil/index.wxml'] = [$gwx10_XC_47, './tool-package/pages/fuelcharging/components/select-oil/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/select-oil/index.wxml'] = $gwx10_XC_47( './tool-package/pages/fuelcharging/components/select-oil/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/select-oil/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/select-oil/index.js";define("tool-package/pages/fuelcharging/components/select-oil/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},oilsups:{type:Array,value:[],observer:function(n){var e=n.find((function(n){return n.selected}));e&&(e=e.gunnos.map((function(n){return n.gunnames=[n.gunno,n.gunname.replace(n.gunno,"")],n})));var t=n.findIndex((function(n){return n.selected}));this.setData({list:n,guns:e,oilIndex:t})}}},data:{list:[],guns:{},oilIndex:-1,gunsIndex:-1},methods:{show:function(){this.selectComponent("#popup-oil").openPop()},close:function(){this.success()},closePop:function(){this.selectComponent("#popup-oil").closePop()},selecOilNo:function(n){var e=n.currentTarget.dataset.index,t=this.data.list.map((function(n,t){return n.selected=!1,e==t&&(n.selected=!0),n}));this.initGuns(e),this.setData({list:t,oilIndex:e,gunsIndex:-1})},initGuns:function(n){var e=this.data.list[n].gunnos;e=e.map((function(n){return n.selected=!1,n.gunnames=[n.gunno,n.gunname.replace(n.gunno,"")],n})),this.setData({guns:e,gunsIndex:-1})},selecGuns:function(n){var e=n.currentTarget.dataset.index,t=this.data.guns.map((function(n,t){return n.selected=!1,e==t&&(n.selected=!0),n}));this.setData({guns:t,gunsIndex:e}),this.closePop()},success:function(){var n=this.data,e=n.oilIndex,t=n.gunsIndex;this.triggerEvent("success",{oilIndex:e,gunsIndex:t})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/select-oil/index.js'});require("tool-package/pages/fuelcharging/components/select-oil/index.js");$gwx10_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_48 || [];
function gz$gwx10_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,'油站详情'])
Z([[2,'&&'],[[7],[3,'isloaded']],[[7],[3,'stationInfo']]])
Z([3,'page-cont'])
Z([a,[3,'padding-top:'],[[7],[3,'navBarHei']],[3,'px;']])
Z([[2,'>'],[[6],[[7],[3,'stationPrice']],[3,'country_price']],[[6],[[7],[3,'stationPrice']],[3,'discount_price']]])
Z([3,'panel-body'])
Z([[2,'>'],[[6],[[6],[[7],[3,'selectInfo']],[3,'moneyInfo']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'selectInfo']],[3,'moneyInfo']])
Z([3,'selectMoney'])
Z([a,[3,'btn-col flex flex-center '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([1,false])
Z([[6],[[7],[3,'couponPrice']],[3,'saveMoney']])
Z([3,'selectCoupon'])
Z([3,'coupe-list  flex flex-center'])
Z([[2,'<='],[[6],[[7],[3,'couponlist']],[3,'length']],[1,0]])
Z([[7],[3,'curCoupon']])
Z([3,'foot-fixed'])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[7],[3,'isloaded']],[[2,'!'],[[7],[3,'stationInfo']]]])
Z([3,'selectOilAndGuns'])
Z([3,'pop-showOil'])
Z([[7],[3,'guninfo']])
Z([3,'pop-coupeIntro'])
Z([3,'pop-oilIntro'])
Z([[7],[3,'stationInfo']])
Z([3,'openLocation'])
Z([3,'handleOrder'])
Z([[6],[[7],[3,'stationInfo']],[3,'latitude']])
Z([[6],[[7],[3,'stationInfo']],[3,'longitude']])
Z([3,'pop-payDialog'])
Z(z[30])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
Z([3,'selectCoupeSuccess'])
Z([3,'copueList'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_48=true;
var x=['./tool-package/pages/fuelcharging/detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_48_1()
var cVM=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,cVM)
var xSM=_v()
_(r,xSM)
if(_oz(z,5,e,s,gg)){xSM.wxVkey=1
var hWM=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var oXM=_v()
_(hWM,oXM)
if(_oz(z,8,e,s,gg)){oXM.wxVkey=1
}
var cYM=_n('view')
_rz(z,cYM,'class',9,e,s,gg)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,10,e,s,gg)){oZM.wxVkey=1
var a2M=_v()
_(oZM,a2M)
var t3M=function(b5M,e4M,o6M,gg){
var o8M=_mz(z,'view',['bindtap',12,'class',1,'data-index',2],[],b5M,e4M,gg)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,15,b5M,e4M,gg)){f9M.wxVkey=1
}
f9M.wxXCkey=1
_(o6M,o8M)
return o6M
}
a2M.wxXCkey=2
_2z(z,11,t3M,e,s,gg,a2M,'item','index','')
}
var l1M=_v()
_(cYM,l1M)
if(_oz(z,16,e,s,gg)){l1M.wxVkey=1
}
var c0M=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,19,e,s,gg)){hAN.wxVkey=1
}
else{hAN.wxVkey=2
var oBN=_v()
_(hAN,oBN)
if(_oz(z,20,e,s,gg)){oBN.wxVkey=1
}
oBN.wxXCkey=1
}
hAN.wxXCkey=1
_(cYM,c0M)
oZM.wxXCkey=1
l1M.wxXCkey=1
_(hWM,cYM)
oXM.wxXCkey=1
_(xSM,hWM)
var cCN=_n('view')
_rz(z,cCN,'class',21,e,s,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,22,e,s,gg)){oDN.wxVkey=1
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,23,e,s,gg)){lEN.wxVkey=1
}
oDN.wxXCkey=1
lEN.wxXCkey=1
_(xSM,cCN)
}
var oTM=_v()
_(r,oTM)
if(_oz(z,24,e,s,gg)){oTM.wxVkey=1
}
var aFN=_mz(z,'select-oil',['bind:success',25,'id',1,'oilsups',2],[],e,s,gg)
_(r,aFN)
var tGN=_n('coupe-intro')
_rz(z,tGN,'id',28,e,s,gg)
_(r,tGN)
var eHN=_n('oil-intro')
_rz(z,eHN,'id',29,e,s,gg)
_(r,eHN)
var fUM=_v()
_(r,fUM)
if(_oz(z,30,e,s,gg)){fUM.wxVkey=1
var bIN=_mz(z,'pay-dialog',['bind:navigate',31,'bind:success',1,'data-latitude',2,'data-longitude',3,'id',4,'station',5],[],e,s,gg)
_(fUM,bIN)
}
var oJN=_mz(z,'app-user-login',['bind:success',37,'id',1],[],e,s,gg)
_(r,oJN)
var xKN=_n('app-privacy-setting')
_rz(z,xKN,'id',39,e,s,gg)
_(r,xKN)
var oLN=_mz(z,'coupe-pop-list',['bind:selectCoupe',40,'id',1],[],e,s,gg)
_(r,oLN)
xSM.wxXCkey=1
oTM.wxXCkey=1
fUM.wxXCkey=1
fUM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/detail/index.wxml'] = [$gwx10_XC_48, './tool-package/pages/fuelcharging/detail/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/detail/index.wxml'] = $gwx10_XC_48( './tool-package/pages/fuelcharging/detail/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/detail/index.js";define("tool-package/pages/fuelcharging/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../requests/request"),o=l(require("../../../../service/location")),a=l(require("../../../../service/user")),r=l(require("../../../../service/getWxOpenId.js")),i=l(require("../../../../utils/log.js")),s=l(require("../../../../utils/cache/cacheutil")),c=l(require("../../../../utils/dayjs")),u=require("../../../../service/complex/activity-helper");function l(e){return e&&e.__esModule?e:{default:e}}Page({data:{navBarHei:getApp().globalData.navigationBarHeight,background:"transparent",stationId:"",money:{money:"",oil:"0.00"},focusmoney:!1,stationInfo:null,isloaded:!1,myPosisiton:{latitude:0,longitude:0},stationPrice:{discount_price:0,country_price:0},guninfo:[],cacheOilSize:"92#",selectInfo:{oilItem:null,gunsItem:null,moneyInfo:null},couponPrice:{saveMoney:0,downprice:0,litre:0,paymoney:0,subtractCouponPrice:0},order:{orderNo:"",orderprice:0},forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/shareapp-detail.jpg?timestamp="+(0,c.default)().format("YYYYMMDDHHmm"),imageTimeline:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/sharetimeline-detail.jpg?timestamp="+(0,c.default)().format("YYYYMMDDHHmm"),title:"来之家加油，站超多，巨划算"},couponlist:[],curCoupon:null},onLoad:function(e){var t=this,n=e.id,o=e.latitude||0,a=e.longitude||0;this.setData({stationId:n,myPosisiton:{latitude:o,longitude:a}},(function(){t.init()}))},onReady:function(){},onShow:function(){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))()},onPageScroll:function(e){e.scrollTop>=30?"transparent"==this.data.background&&this.setData({background:"#fff"}):"#fff"==this.data.background&&this.setData({background:"transparent"})},onShareAppMessage:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.imageUrlResult,path:"/tool-package/pages/fuelcharging/detail/index?id="+this.data.stationId})},onShareTimeline:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.imageUrlResult,path:"/tool-package/pages/fuelcharging/detail/index?id="+this.data.stationId})},init:function(){var n=this;return t(e().mark((function t(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,s.default.get("cache.FuelOilSize");case 3:(o=e.sent)&&n.setData({cacheOilSize:o}),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:if(0!=n.data.myPosisiton.latitude&&0!=n.data.myPosisiton.longitude){e.next=16;break}return e.next=12,n.getUserLocation();case 12:if(e.sent.cityid){e.next=16;break}return n.getDetail(),e.abrupt("return");case 16:n.getDetail(),getApp().AH_STAT.Event.stat("evt","pv","wxauto_home_gas_detail_pv");case 18:case"end":return e.stop()}}),t,null,[[0,7]])})))()},getUserLocation:function(){var n=this;return t(e().mark((function a(){return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.abrupt("return",new Promise(function(){var a=t(e().mark((function t(a,r){var i,s,c,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={lat:39.97836392809337,lng:116.3058889521651},e.prev=1,e.next=4,o.default.getLocation();case 4:return 0!=(s=e.sent).latitude&&0!=s.longitude&&(i={lat:s.latitude,lng:s.longitude}),e.next=8,n.myLocation(i);case 8:c=e.sent,u=c.result,l={address:u.formatted_address||u.cityname,cityid:u.cityid,cityname:u.cityname,latitude:i.lat,longitude:i.lng},n.setData({myPosisiton:l},(function(){a(l)})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(1),a({});case 17:case"end":return e.stop()}}),t,null,[[1,14]])})));return function(e,t){return a.apply(this,arguments)}}()));case 1:case"end":return a.stop()}}),a)})))()},myLocation:function(o){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,n.chefuwuGasLocation)(o));case 1:case"end":return e.stop()}}),t)})))()},getDetail:function(){var o=this;return t(e().mark((function t(){var r,i,s,c,u,l,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=o.data,i=r.stationId,s=r.myPosisiton,c=s.latitude,u=s.longitude,e.next=3,a.default.getUser();case 3:l=e.sent,d={stationid:i,latitude:c,longitude:u,oilcode:"",pcpopclub:l?l.session:""},(0,n.chefuwuGasDetail)(d).then((function(e){if(e&&e.result){var t=[],n=-1;e.result.guninfo&&(t=e.result.guninfo.map((function(e,t){return e.selected=!1,e.oilname==o.data.cacheOilSize&&(e.selected=!0,n=t),e})),-1==n&&(o.setData({cacheOilSize:"92#"}),t=e.result.guninfo.map((function(e,t){return e.selected=!1,e.oilname==o.data.cacheOilSize&&(e.selected=!0,n=t),e}))));var a=e.result.stationinfo,r=a.discount_price,i=a.country_price,s=a.station_name,c=a.location,u=a.station_pic,l=a.latitude,d=a.longitude,p=a.distance;o.setData({stationInfo:{discount_price:r,country_price:i,station_name:s,location:c,station_pic:u,latitude:l,longitude:d,distance:p},guninfo:t,stationPrice:{discount_price:e.result.stationinfo.discount_price,country_price:e.result.stationinfo.country_price,downPrice:((1e4*e.result.stationinfo.country_price-1e4*e.result.stationinfo.discount_price)/1e4).toFixed(2)}},(function(){o._isFirstRender=!0,o.selectOilAndGuns({detail:{oilIndex:n,gunsIndex:-1}})}))}o.setData({isloaded:!0})})).catch((function(){o.setData({isloaded:!0})}));case 6:case"end":return e.stop()}}),t)})))()},handleInputMoney:function(e){var t=e.detail.value;t=function(e){var t=e.toString();0==t.indexOf(".")&&(t="1"+t);(t=(t=(t=(t=t.replace(/[^\d.]/g,"")).replace(/\.{2,}/g,".")).replace(".","$#$").replace(/\./g,"").replace("$#$",".")).replace(/^(\-)*(\d+)\.(\d\d).*$/,"$1$2.$3")).indexOf(".")<0&&""!=t&&(t=parseFloat(t));return t}(t),this.setData({"money.money":t})},openPop:function(e){var t=e.currentTarget.dataset.type,n=this.selectComponent("#"+t);n&&n.show();var o=e.currentTarget.dataset.sta;"oil"==o?getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_detail_number_click"):"gun"==o&&getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_detail_gun_click")},handleFocus:function(){this.setData({focusmoney:!0})},handleBlur:function(){this.setData({focusmoney:!1}),this.handleComplte()},reloadData:function(){this.init()},selectOilAndGuns:function(e){var t=this,n=e.detail,o=n.gunsIndex,a=n.oilIndex,r=this.data.guninfo[a];this.setData({stationPrice:{discount_price:r.discountPrice,country_price:r.countryPrice,downPrice:((1e4*r.countryPrice-1e4*r.discountPrice)/1e4).toFixed(2)},selectInfo:{oilItem:r,gunsItem:"-1"!=o?r.gunnos[o]:null,moneyInfo:r.moneyinfo.filter((function(e){return 100!=e.money}))}},(function(){t._isFirstRender?t._isFirstRender=!1:t.initTotalMoney()}))},vaildGuns:function(){this.data.selectInfo.gunsItem||wx.showToast({icon:"none",title:"请选择油枪"})},selectMoney:function(e){var t=this,n=e.currentTarget.dataset.index;if(this.data.selectInfo.gunsItem){var o=this.data.selectInfo.moneyInfo.map((function(e,t){return e.selected=!1,t==n&&(e.selected=!0),e}));this.setData({"selectInfo.moneyInfo":o,"money.money":o[n].money},(function(){t.initTotalMoney()})),getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_detail_limit_click",{type:o[n].money})}else wx.showToast({icon:"none",title:"请选择油枪"})},initTotalMoney:function(){var o=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.getUser();case 2:if((r=e.sent)&&r.userid){e.next=6;break}return a.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:if(o.data.selectInfo.oilItem&&o.data.money.money){e.next=9;break}return o.setData({couponPrice:{saveMoney:0,downprice:0,litre:0,paymoney:0,subtractCouponPrice:0},couponlist:[],curCoupon:null}),e.abrupt("return");case 9:i={stationid:o.data.stationId,usermoney:o.data.money.money,oilcode:o.data.selectInfo.oilItem.oilno,guncode:o.data.selectInfo.gunsItem.gunno,pcpopclub:r?r.session:""},wx.showLoading({title:"计算中"}),(0,n.couponAndPrice)(i).then((function(e){if(wx.hideLoading(),e&&e.result){var t=o.data.couponlist.map((function(e){return e.codeNo})),n=e.result.couponlist||[],a=n.map((function(e){return e.codeNo})),r=!0;return JSON.stringify(t)==JSON.stringify(a)&&(r=!1),o.setData({couponPrice:{saveMoney:e.result.saveMoney,downprice:e.result.downprice,litre:e.result.litre,paymoney:e.result.paymoney,subtractCouponPrice:e.result.subtractCouponPrice}}),void(r&&o.setData({couponlist:n,curCoupon:n.find((function(e){return 1==e.selected}))}))}wx.showToast({icon:"none",title:e.message||"计算失败"})})).catch((function(e){var t=o.data.selectInfo.moneyInfo.map((function(e){return e.selected=!1,e}));o.setData({"selectInfo.moneyInfo":t,"money.money":0,couponPrice:{saveMoney:0,downprice:0,litre:0,paymoney:0,subtractCouponPrice:0}}),wx.hideLoading(),wx.showToast({icon:"none",title:e.message})}));case 12:case"end":return e.stop()}}),t)})))()},openLocation:function(e){var t=e.currentTarget.dataset,n=t.latitude,o=t.longitude;wx.openLocation({latitude:Number(n),longitude:Number(o),name:this.data.stationInfo.station_name,address:this.data.stationInfo.location})},handleComplte:function(){var e=this;if(this.data.money.money){(this.data.money.money<5||this.data.money.money>2e3)&&(wx.showToast({icon:"none",title:"请输入5-2000元以内的加油金额"}),this.setData({"money.money":0}));var t=this.data.selectInfo.moneyInfo.map((function(t){return t.selected=!1,t.money==e.data.money.money&&(t.selected=!0),t}));this.setData({"selectInfo.moneyInfo":t}),this.initTotalMoney()}else{var n=this.data.selectInfo.moneyInfo.map((function(e){return e.selected=!1,e}));this.setData({"selectInfo.moneyInfo":n,couponPrice:{saveMoney:0,downprice:0,litre:0,paymoney:0,subtractCouponPrice:0},couponlist:[],curCoupon:null})}getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_detail_price_click")},createOrder:function(){var o=this;return t(e().mark((function t(){var i,c,u,l,d,p,f,m,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=o.data,c=i.money.money,u=i.selectInfo,l=u.gunsItem,d=u.oilItem,p=i.stationId,getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_detail_pay_click"),l){e.next=5;break}return wx.showToast({icon:"none",title:"请选择油枪"}),e.abrupt("return");case 5:if(c){e.next=8;break}return wx.showToast({icon:"none",title:"请输入金额"}),e.abrupt("return");case 8:return e.next=10,a.default.getUser();case 10:if((f=e.sent)&&f.userid){e.next=14;break}return a.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 14:if(m=getApp().globalData.openid){e.next=19;break}return e.next=18,(0,r.default)();case 18:m=e.sent;case 19:g={usermoney:c,stationid:p,oilcode:d.oilno,guncode:l.gunno,pagetype:"wx_xcx",openid:m,sourceid:"99001145",couponno:o.data.curCoupon?o.data.curCoupon.codeNo:"",pcpopclub:f?f.session:""},wx.showLoading({title:"加载中"}),(0,n.CreateOrderSmartApp)(g).then((function(e){if(0==e.returncode||-900==e.returncode){o.setData({order:{orderNo:e.result.ordernum,orderprice:e.result.orderprice?e.result.orderprice:0,orderTips:e.result.title?e.result.title:"",orderType:-900!=e.returncode?1:2}});try{s.default.put("cache.FuelOilSize",g.oilcode+"#",-1)}catch(e){}o.data.stationInfo.distance>=1?(wx.hideLoading(),o.openPop({currentTarget:{dataset:{type:"pop-payDialog"}}})):o.handleOrder()}else wx.hideLoading(),wx.showToast({icon:"none",title:e.message})})).catch((function(e){setTimeout((function(){wx.hideLoading()}),2e3)}));case 22:case"end":return e.stop()}}),t)})))()},handleOrder:function(){var n=this;return t(e().mark((function t(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:1==(o=n.data.order).orderType?n.payOrder():(wx.hideLoading(),wx.showModal({title:"",content:o.orderTips,cancelText:"取消订单",confirmText:"去付款",showCancel:!0,complete:function(e){e.cancel?n.cancelOrder():e.confirm&&n.payOrder()}}));case 2:case"end":return e.stop()}}),t)})))()},payOrder:function(){var o=this;return t(e().mark((function t(){var a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=getApp().globalData.openid){e.next=5;break}return e.next=4,(0,r.default)();case 4:a=e.sent;case 5:wx.showLoading({title:"加载中"}),s={openId:a,orderNo:o.data.order.orderNo,orderroute:1039},(0,n.stationGetPayParam)(s).then((function(e){var t=o.data,n=t.order.orderprice,a=t.couponPrice.subtractCouponPrice;if(wx.hideLoading(),0==e.returncode&&e.result.encodedorder)try{var r=JSON.parse(e.result.encodedorder);wx.requestPayment({timeStamp:r.timeStamp,nonceStr:r.nonceStr,package:r.package,signType:"MD5",paySign:r.paySign,success:function(e){n?n>=100&&(0,u.completeTaskClick)(o,24):a&&a>=100&&(0,u.completeTaskClick)(o,24);try{i.default.info(JSON.stringify({page:"oil--success",orderNo:o.data.order.orderNo,resultMsg:e.errMsg})),wx.navigateTo({url:"/tool-package/pages/fuelcharging/paysuccess/index?ordernum="+o.data.order.orderNo})}catch(e){}},fail:function(t){try{i.default.info(JSON.stringify({page:"oil--error",orderNo:o.data.order.orderNo,resultMsg:e.errMsg}))}catch(e){}}})}catch(e){console.log("唤起微信收银台失败")}else wx.showToast({icon:"none",title:e.message})})).catch((function(e){wx.hideLoading(),wx.showToast({icon:"none",title:e.message})}));case 8:case"end":return e.stop()}}),t)})))()},cancelOrder:function(){var o=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.getUser();case 2:r=e.sent,i={pcpopclub:r?r.session:"",ordernum:o.data.order.orderNo},(0,n.stationCancelOrder)(i).then((function(e){}));case 5:case"end":return e.stop()}}),t)})))()},selectCoupon:function(){if(!(this.data.couponlist.length<=0)){var e=this.selectComponent("#copueList");e&&(e.setData({list:this.data.couponlist}),e.show())}},selectCoupeSuccess:function(e){var t=e.detail;this.setData({couponList:t,curCoupon:t.find((function(e){return 1==e.selected}))})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/fuelcharging/detail/index.js'});require("tool-package/pages/fuelcharging/detail/index.js");$gwx10_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_49 || [];
function gz$gwx10_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shareData']])
Z([1,'fuelCharging'])
Z([3,'sharePoster'])
Z(z[0])
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[4])
Z([3,''])
Z([3,'logo-cont flex flex-center'])
Z([3,'center'])
Z([[7],[3,'showTimeLine']])
Z([3,'selectArea'])
Z([3,'search-cont flex flex-center'])
Z([[7],[3,'myPosisiton']])
Z([[2,'&&'],[[7],[3,'userInfo']],[[7],[3,'isLoaded']]])
Z([[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'&&'],[[7],[3,'showFilter']],[[7],[3,'curFilter']]])
Z([[2,'=='],[[6],[[7],[3,'curFilter']],[3,'type']],[1,'more']])
Z([[7],[3,'gasList']])
Z([3,'id'])
Z([3,'jumpDetail'])
Z([a,[3,'oilstation-card '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'recomment']],[1,' oilstation-card_best'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'recomment']])
Z([[2,'>'],[[6],[[7],[3,'today']],[3,'length']],[1,0]])
Z([3,'card-info'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'item']],[3,'tips1']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoaded']]],[[7],[3,'hasMore']]])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isLoaded']],[[2,'!'],[[6],[[7],[3,'gasList']],[3,'length']]]],[[7],[3,'hasMore']]])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'shareAppClick'])
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([3,'copueList'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_49=true;
var x=['./tool-package/pages/fuelcharging/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_49_1()
var cNN=_v()
_(r,cNN)
if(_oz(z,0,e,s,gg)){cNN.wxVkey=1
var aTN=_mz(z,'poster',['bizType',1,'id',1,'sharedata',2],[],e,s,gg)
_(cNN,aTN)
}
var tUN=_mz(z,'app-navigation',['back',4,'background',1,'from',2,'home',3,'title',4],[],e,s,gg)
var eVN=_mz(z,'view',['class',9,'slot',1],[],e,s,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,11,e,s,gg)){bWN.wxVkey=1
}
bWN.wxXCkey=1
_(tUN,eVN)
_(r,tUN)
var oXN=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,14,e,s,gg)){xYN.wxVkey=1
}
xYN.wxXCkey=1
_(r,oXN)
var hON=_v()
_(r,hON)
if(_oz(z,15,e,s,gg)){hON.wxVkey=1
var oZN=_v()
_(hON,oZN)
if(_oz(z,16,e,s,gg)){oZN.wxVkey=1
var f1N=_v()
_(oZN,f1N)
var c2N=function(o4N,h3N,c5N,gg){
var l7N=_v()
_(c5N,l7N)
if(_oz(z,19,o4N,h3N,gg)){l7N.wxVkey=1
}
l7N.wxXCkey=1
return c5N
}
f1N.wxXCkey=2
_2z(z,17,c2N,e,s,gg,f1N,'item','index','index')
}
else{oZN.wxVkey=2
}
oZN.wxXCkey=1
}
else{hON.wxVkey=2
}
var oPN=_v()
_(r,oPN)
if(_oz(z,20,e,s,gg)){oPN.wxVkey=1
var a8N=_v()
_(oPN,a8N)
if(_oz(z,21,e,s,gg)){a8N.wxVkey=1
}
a8N.wxXCkey=1
}
var t9N=_v()
_(r,t9N)
var e0N=function(oBO,bAO,xCO,gg){
var fEO=_mz(z,'view',['bindtap',24,'class',1,'data-id',2],[],oBO,bAO,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,27,oBO,bAO,gg)){cFO.wxVkey=1
var hGO=_v()
_(cFO,hGO)
if(_oz(z,28,oBO,bAO,gg)){hGO.wxVkey=1
}
hGO.wxXCkey=1
}
var oHO=_n('view')
_rz(z,oHO,'class',29,oBO,bAO,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,30,oBO,bAO,gg)){cIO.wxVkey=1
}
var oJO=_v()
_(oHO,oJO)
if(_oz(z,31,oBO,bAO,gg)){oJO.wxVkey=1
}
cIO.wxXCkey=1
oJO.wxXCkey=1
_(fEO,oHO)
cFO.wxXCkey=1
_(xCO,fEO)
return xCO
}
t9N.wxXCkey=2
_2z(z,22,e0N,e,s,gg,t9N,'item','index','id')
var cQN=_v()
_(r,cQN)
if(_oz(z,32,e,s,gg)){cQN.wxVkey=1
var lKO=_n('list-loading')
_(cQN,lKO)
}
var oRN=_v()
_(r,oRN)
if(_oz(z,33,e,s,gg)){oRN.wxVkey=1
}
var lSN=_v()
_(r,lSN)
if(_oz(z,34,e,s,gg)){lSN.wxVkey=1
}
var aLO=_mz(z,'app-user-login',['bind:success',35,'id',1],[],e,s,gg)
_(r,aLO)
var tMO=_mz(z,'app-share-popup',['bind:shareApp',37,'bind:timeline',1,'id',2],[],e,s,gg)
_(r,tMO)
var eNO=_n('coupe-pop-list')
_rz(z,eNO,'id',40,e,s,gg)
_(r,eNO)
var bOO=_n('app-privacy-setting')
_rz(z,bOO,'id',41,e,s,gg)
_(r,bOO)
cNN.wxXCkey=1
cNN.wxXCkey=3
hON.wxXCkey=1
oPN.wxXCkey=1
cQN.wxXCkey=1
cQN.wxXCkey=3
oRN.wxXCkey=1
lSN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/index.wxml'] = [$gwx10_XC_49, './tool-package/pages/fuelcharging/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/index.wxml'] = $gwx10_XC_49( './tool-package/pages/fuelcharging/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/index.js";define("tool-package/pages/fuelcharging/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=d(require("../../../service/location")),n=d(require("./utils/gcj02Towgs84")),s=require("../../../requests/request"),c=d(require("../../../service/user")),o=d(require("../../../utils/cache/cacheutil")),u=require("../../../utils/util"),l=d(require("../../../utils/dayjs"));function d(t){return t&&t.__esModule?t:{default:t}}Page({data:{navBarHei:getApp().globalData.navigationBarHeight,showTimeLine:!0,background:"transparent",searchValue:"",tabPos:222,filterParam:[],showFilter:!1,filterIndex:-1,curFilter:null,fixed:!1,myPosisiton:null,page:{page:1,pagesize:20},hasMore:!0,isLoaded:!1,imei:getApp().globalData.imei,gasList:[],cacheOilSize:"",recommendList:[],today:[],navData:{blackShare:"https://z.autoimg.cn/miniprogram_service/wxapp/car/series-v2/series-share2.png"},shareData:{img:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/shareposter.jpg?timestamp="+(0,l.default)().format("YYYYMMDDHHmm")},forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/shareapp.jpg?timestamp="+(0,l.default)().format("YYYYMMDDHHmm"),imageTimeline:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/sharetimeline.jpg?timestamp="+(0,l.default)().format("YYYYMMDDHHmm"),title:"来汽车之家加油，单单享折扣"},couponList:[],userInfo:null,activateId:"oil-sale-2024"},onLoad:function(t){this.getTabRect(),this.init()},onShow:function(){this.getMyCoupe()},onReady:function(){getApp().globalIsPc()&&this.setData({showTimeLine:!1})},onPageScroll:function(t){var e=t.scrollTop;e>=this.data.navBarHei?"transparent"==this.data.background&&this.setData({background:"#fff"}):"#fff"==this.data.background&&this.setData({background:"transparent"}),e>=this.data.tabPos-this.data.navBarHei?this.data.fixed||this.setData({fixed:!0}):this.data.fixed&&this.setData({fixed:!1})},onReachBottom:function(){this.data.hasMore&&(this.setData({"page.page":this.data.page.page+1}),this.search(2))},onShareAppMessage:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.imageUrlResult,path:"/tool-package/pages/fuelcharging/index"})},onShareTimeline:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.imageUrlResult,path:"/tool-package/pages/fuelcharging/index"})},getTabRect:function(){var t=this;wx.createSelectorQuery().select(".search-tab").boundingClientRect().exec((function(e){if(e){var a=e[0].top;t.setData({tabPos:a})}}))},init:function(){var t=this;return i(a().mark((function e(){var i,r,n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o.default.get("cache.FuelOilSize");case 3:(i=e.sent)&&t.setData({cacheOilSize:i}),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:return getApp().AH_STAT.Event.stat("evt","pv","wxauto_home_gas_list_pv"),e.prev=10,e.next=13,t.getUserLocation();case 13:if(r=e.sent,0!=t.data.myPosisiton.latitude||0!=t.data.myPosisiton.longitude){e.next=17;break}return t.setData({isLoaded:!0}),e.abrupt("return");case 17:return e.next=19,(0,s.stationFilter)({cityid:r.cityid});case 19:0==(n=e.sent).returncode&&n.result&&n.result.filter&&(t.initFilter(n.result.filter),t.setData({today:n.result.today}),t.search()),e.next=26;break;case 23:e.prev=23,e.t1=e.catch(10),t.setData({isLoaded:!0});case 26:case"end":return e.stop()}}),e,null,[[0,7],[10,23]])})))()},initFilter:function(t){var e=this;return i(a().mark((function i(){var r,n,s,c,o,u;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.data.filterParam,n=t.oilcode.qiyou.concat(t.oilcode.chaiyou),s=e.data.cacheOilSize,n.find((function(t){return t==s}))||(s=""),s||(s="92#"),c={},n=n.map((function(t){var e={};return e.name=t+("0#"==t?"柴油":"汽油"),e.value=t,e.selected=!1,s==t&&(e.selected=!0,c.name=e.name,c.value=e.value),e})),c.list=n,r.push(c),o={name:t.sort[0].name,value:t.sort[0].type,list:t.sort.map((function(t){return t.value=t.type,t.selected=2==t.type,t}))},r.push(o),u={name:t.brands[0].gasbrandname,value:t.brands[0].gasbrandtype,type:"more",list:t.brands.map((function(t){var e={name:t.gasbrandname,value:t.gasbrandtype,selected:!0};return e}))},r.push(u),e.setData({filterParam:r});case 14:case"end":return a.stop()}}),i)})))()},getUserLocation:function(){var t=this;return i(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise(function(){var e=i(a().mark((function e(i,s){var c,o,u,l,d,p;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c={lat:39.97836392809337,lng:116.3058889521651},e.prev=1,e.next=4,r.default.getLocation();case 4:return 0!=(o=e.sent).latitude&&0!=o.longitude&&(c={lat:o.latitude,lng:o.longitude}),e.next=8,t.myLocation(c);case 8:u=e.sent,l=u.result,d=n.default.wgs84togcj02(c.lng,c.lat),p={address:l.formatted_address||l.cityname,cityid:l.cityid,cityname:l.cityname,latitude:c.lat,longitude:c.lng,gcjLat:d[1],gcjLng:d[0]},t.setData({myPosisiton:p},(function(){i(p)})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),i({});case 18:case"end":return e.stop()}}),e,null,[[1,15]])})));return function(t,a){return e.apply(this,arguments)}}()));case 1:case"end":return e.stop()}}),e)})))()},selectArea:function(){var t,e=this;getApp().AH_STAT.Event.stat("evt","click","wxauto_home_gas_sou_click"),wx.chooseLocation({latitude:this.data.myPosisiton.gcjLat,longitude:this.data.myPosisiton.gcjLng,success:(t=i(a().mark((function t(i){var r,s,c,o,u;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.default.gcj02towgs84(i.longitude,i.latitude),s={lat:r[1],lng:r[0]},t.next=4,e.myLocation(s);case 4:c=t.sent,o=c.result,u={address:o.formatted_address||i.name||o.cityname,cityid:o.cityid,cityname:o.cityname,latitude:s.lat,longitude:s.lng,gcjLat:i.latitude,gcjLng:i.longitude},e.setData({myPosisiton:u}),e.search();case 9:case"end":return t.stop()}}),t)}))),function(e){return t.apply(this,arguments)})})},myLocation:function(t){return i(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,s.chefuwuGasLocation)(t));case 1:case"end":return e.stop()}}),e)})))()},btnSearch:function(){this.search()},search:function(){var t=arguments,r=this;return i(a().mark((function i(){var n,s,o,u,l,d,p,h,f,g;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,r.data.filterParam.length){a.next=4;break}return r.init(),a.abrupt("return");case 4:return s=r.data,o=s.myPosisiton,u=o.latitude,l=o.longitude,d=o.cityid,p=s.filterParam,h=s.imei,r.setData({isLoaded:!1}),a.next=8,c.default.getUser();case 8:f=a.sent,g=e(e({},r.data.page),{},{latitude:u,longitude:l,cityid:d,oilcode:p[0].value,ordertype:p[1].value,gastypes:p[2].value,deviceid:h,pcpopclub:f?f.session:""}),1==n?r.setData({gasList:[],"page.page":1,hasMore:!0},(function(){g.page=r.data.page.page,r.searchReq(g)})):r.searchReq(g);case 11:case"end":return a.stop()}}),i)})))()},searchReq:function(t){var e=this;(0,s.chefuwuGasList)(t).then((function(a){if(0==a.returncode&&a.result&&a.result.list){a.result.list=e.handleGasList(a.result.list);var i=e.data.gasList.concat(a.result.list),r=a.result.hasMore;if(1==t.page){var n=a.result.lowPrice?[a.result.lowPrice]:a.result.favorite?[a.result.favorite]:[];n.length<=0&&i.length>0&&(n.push(i[0]),i.splice(0,1)),n=e.handleGasList(n),a.result.favorite&&(n[0].tag="常去"),n.length>0&&(n[0].type="recomment",i.unshift(n[0]))}e.setData({gasList:i,hasMore:r})}e.setData({isLoaded:!0})})).catch((function(){e.setData({hasMore:!1,isLoaded:!0})}))},inputSearch:function(t){var e=t.detail.value;this.setData({searchValue:e})},openFilter:function(t){var e=t.currentTarget.dataset,a=e.index,i=e.item;this.setData({showFilter:!0,filterIndex:a,curFilter:i})},closeFilter:function(){this.setData({showFilter:!1,filterIndex:-1,curFilter:null})},selectFilterItem:function(e){var a=e.currentTarget.dataset.index,i=this.data.curFilter;if("more"==i.type){var r=i.list[a];if("0"==r.value){var n=r.selected;i.list.forEach((function(t){t.selected=!n}))}else{var s=!1;i.list.forEach((function(t,e){e==a&&(t.selected=!t.selected,s=t.selected)}));var c=i.list.findIndex((function(t){return"0"==t.value}));s?i.list[c].selected||i.list.filter((function(t){return t.selected})).length==i.list.length-1&&(i.list[c].selected=!0):i.list[c].selected&&(i.list[c].selected=!1)}this.setData({curFilter:i})}else i.list.forEach((function(t){t.selected=!1})),i.list[a].selected=!0,i.value=i.list[a].value,i.name=i.list[a].name,this.setData(t({},"filterParam[".concat(this.data.filterIndex,"]"),i)),0==this.data.filterIndex?getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_number_click"):getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_dis_click"),this.closeFilter(),this.search()},confirmFilter:function(){var e=this.data.curFilter,a=e.list.find((function(t){return"0"==t.value})),i=!1;if(a.selected)e.value="0",e.name=a.name,i=!0;else{var r=e.list.filter((function(t){return t.selected}));i=r.length>0,e.value=r.map((function(t){return t.value})).join(","),e.name=r.map((function(t){return t.name})).join(",")}i?(this.setData(t({},"filterParam[".concat(this.data.filterIndex,"]"),e)),this.closeFilter(),this.search(),getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_brand_click")):wx.showToast({icon:"none",title:"请选择筛选条件"})},handleGasList:function(t){return t.map((function(t){return{id:t.id,oil_id:t.oil_id,source:t.source,station_pic:t.station_pic,station_name:t.station_name,distance:t.distance,location:t.location,station_price:t.station_price,discount_price:t.discount_price,tips1:t.tips1,tips2:t.tips2}}))},jumpDetail:function(t){return i(a().mark((function e(){var i,r,n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.currentTarget.dataset.id,r={id:i,latitude:0,longitude:0},getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_list_click"),e.next=5,c.default.getUser();case 5:if((n=e.sent)&&n.userid){e.next=9;break}return c.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 9:wx.navigateTo({url:"/tool-package/pages/fuelcharging/detail/index?"+(0,u.queryString)(r)});case 10:case"end":return e.stop()}}),e)})))()},loginSuccessClick:function(){this.loginBackReload()},loginBackReload:function(){this.getMyCoupe(),this.search()},reladePageData:function(){this.setData({isLoaded:!1}),this.data.filterParam.length?this.search():this.init()},shareClick:function(){this.selectComponent("#sharePopup").show()},timelineClick:function(){this.selectComponent("#sharePoster").handlePoster()},shareAppClick:function(){},jumpSeckill:function(){wx.navigateTo({url:"/tool-package/pages/fuelcharging/seckill/index"})},seckillProcess:function(t){1==t.currentTarget.dataset.type?c.default.appLogin({statArgv:{source:0}}):this.jumpSeckill()},openCoponList:function(){var t=this.selectComponent("#copueList");t&&t.show()},getUser:function(){return new Promise((function(t){c.default.getUser()?t(c.default.getUser()):o.default.get(o.default.USERINFOKEY).then((function(e){var a=null;1!=e.userstate&&(a=e),t(a)})).catch((function(e){t(null)}))}))},getMyCoupe:function(){var t=this;return i(a().mark((function e(){var i,r,n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getUser();case 2:if(i=e.sent){e.next=5;break}return e.abrupt("return");case 5:return t.setData({userInfo:i}),r={data:{userId:i.userid,pageNo:1,actiKey:t.data.activateId}},e.next=9,(0,s.myPrizeList)(r);case 9:(n=e.sent).result&&n.result.length>0&&t.setData({couponList:n.result});case 11:case"end":return e.stop()}}),e)})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/fuelcharging/index.js'});require("tool-package/pages/fuelcharging/index.js");$gwx10_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_50 || [];
function gz$gwx10_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,''])
Z([[7],[3,'banner']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_50=true;
var x=['./tool-package/pages/fuelcharging/paysuccess/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_50_1()
var oRO=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,oRO)
var xQO=_v()
_(r,xQO)
if(_oz(z,5,e,s,gg)){xQO.wxVkey=1
}
var fSO=_mz(z,'app-user-login',['bind:success',6,'id',1],[],e,s,gg)
_(r,fSO)
var cTO=_n('app-privacy-setting')
_rz(z,cTO,'id',8,e,s,gg)
_(r,cTO)
xQO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/paysuccess/index.wxml'] = [$gwx10_XC_50, './tool-package/pages/fuelcharging/paysuccess/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/paysuccess/index.wxml'] = $gwx10_XC_50( './tool-package/pages/fuelcharging/paysuccess/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/paysuccess/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/paysuccess/index.js";define("tool-package/pages/fuelcharging/paysuccess/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../requests/request"),n=o(require("../../../../service/user")),a=o(require("../../../../service/location"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{order:{times:1,stationName:"-",orderNum:"-",orderTime:"-",payType:"微信支付",discountPrice:0,userMoney:0},banner:null,myPosisiton:{latitude:0,longitude:0}},onLoad:function(e){var t=e.ordernum;this.setData({ordernum:t}),getApp().AH_STAT.Event.stat("evt","pv","wxauto_home_oil_paysuc_pv")},onShow:function(e){this.getOrderInfo(),this.getUserLocation()},getUserLocation:function(){var r=this;return t(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",new Promise(function(){var n=t(e().mark((function t(n,o){var i,u,c,s,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={lat:0,lng:0},e.prev=1,e.next=4,a.default.getLocation();case 4:return u=e.sent,i={lat:u.latitude,lng:u.longitude},e.next=8,r.myLocation(i);case 8:c=e.sent,s=c.result,d={address:s.formatted_address||s.cityname,cityid:s.cityid,cityname:s.cityname,latitude:i.lat,longitude:i.lng},r.setData({myPosisiton:d},(function(){n(d)})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(1),n({});case 17:case"end":return e.stop()}}),t,null,[[1,14]])})));return function(e,t){return n.apply(this,arguments)}}()));case 1:case"end":return n.stop()}}),n)})))()},myLocation:function(n){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,r.chefuwuGasLocation)(n));case 1:case"end":return e.stop()}}),t)})))()},getOrderInfo:function(){var a=this;return t(e().mark((function t(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getUser();case 2:if((o=e.sent)&&o.userid){e.next=6;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:i={ordernum:a.data.ordernum,pcpopclub:o?o.session:""},(0,r.stationOrderDetail)(i).then((function(e){if(e&&0==e.returncode&&e.result){var t=e.result.detail;a.setData({order:{times:1,stationName:t.stationname,orderNum:t.ordernum,orderTime:t.createtime,payType:"微信支付",discountPrice:t.discount,userMoney:t.price}})}}));case 8:case"end":return e.stop()}}),t)})))()},loginSuccessClick:function(){this.getOrderInfo()},viewOrder:function(){getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_paysuc_indent_click");var e="https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderdetail?orderNum=".concat(this.data.ordernum,"&cityId=").concat(this.data.myPosisiton.cityid,"&pvareaid=&miniprogramsource=wxautohome");wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent(e))})},returnHome:function(){getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_paysuc_backhome_click"),wx.reLaunch({url:"/tool-package/pages/fuelcharging/index"})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/fuelcharging/paysuccess/index.js'});require("tool-package/pages/fuelcharging/paysuccess/index.js");$gwx10_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_51 || [];
function gz$gwx10_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,'black'])
Z([3,''])
Z([[7],[3,'prizeList']])
Z([3,'index'])
Z([3,'coupe-list flex flex-center'])
Z([[6],[[7],[3,'item']],[3,'win']])
Z([[2,'&&'],[[7],[3,'appoint']],[[2,'!='],[[7],[3,'oilStatus']],[1,3]]])
Z([[7],[3,'gasList']])
Z([3,'id'])
Z([3,'jumpDetail'])
Z([a,[3,'oilstation-card '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'recomment']],[1,' oilstation-card_best'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'recomment']])
Z([[2,'>'],[[6],[[7],[3,'today']],[3,'length']],[1,0]])
Z([3,'card-info'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'item']],[3,'tips1']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'subscribeMe'])
Z([3,'seckill-step'])
Z([3,'seckill-intro'])
Z([3,'copueList'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_51=true;
var x=['./tool-package/pages/fuelcharging/seckill/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_51_1()
var oVO=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oVO)
var cWO=_v()
_(r,cWO)
var oXO=function(aZO,lYO,t1O,gg){
var b3O=_n('view')
_rz(z,b3O,'class',8,aZO,lYO,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,9,aZO,lYO,gg)){o4O.wxVkey=1
}
else{o4O.wxVkey=2
var x5O=_v()
_(o4O,x5O)
if(_oz(z,10,aZO,lYO,gg)){x5O.wxVkey=1
}
x5O.wxXCkey=1
}
o4O.wxXCkey=1
_(t1O,b3O)
return t1O
}
cWO.wxXCkey=2
_2z(z,6,oXO,e,s,gg,cWO,'item','index','index')
var o6O=_v()
_(r,o6O)
var f7O=function(h9O,c8O,o0O,gg){
var oBP=_mz(z,'view',['bindtap',13,'class',1,'data-id',2],[],h9O,c8O,gg)
var lCP=_v()
_(oBP,lCP)
if(_oz(z,16,h9O,c8O,gg)){lCP.wxVkey=1
var aDP=_v()
_(lCP,aDP)
if(_oz(z,17,h9O,c8O,gg)){aDP.wxVkey=1
}
aDP.wxXCkey=1
}
var tEP=_n('view')
_rz(z,tEP,'class',18,h9O,c8O,gg)
var eFP=_v()
_(tEP,eFP)
if(_oz(z,19,h9O,c8O,gg)){eFP.wxVkey=1
}
var bGP=_v()
_(tEP,bGP)
if(_oz(z,20,h9O,c8O,gg)){bGP.wxVkey=1
}
eFP.wxXCkey=1
bGP.wxXCkey=1
_(oBP,tEP)
lCP.wxXCkey=1
_(o0O,oBP)
return o0O
}
o6O.wxXCkey=2
_2z(z,11,f7O,e,s,gg,o6O,'item','index','id')
var oHP=_mz(z,'app-user-login',['bind:success',21,'id',1],[],e,s,gg)
_(r,oHP)
var xIP=_mz(z,'seckill-step',['bind:subscribeme',23,'id',1],[],e,s,gg)
_(r,xIP)
var oJP=_n('seckill-intro')
_rz(z,oJP,'id',25,e,s,gg)
_(r,oJP)
var fKP=_n('coupe-pop-list')
_rz(z,fKP,'id',26,e,s,gg)
_(r,fKP)
var cLP=_n('app-privacy-setting')
_rz(z,cLP,'id',27,e,s,gg)
_(r,cLP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/seckill/index.wxml'] = [$gwx10_XC_51, './tool-package/pages/fuelcharging/seckill/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/seckill/index.wxml'] = $gwx10_XC_51( './tool-package/pages/fuelcharging/seckill/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/seckill/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/seckill/index.js";define("tool-package/pages/fuelcharging/seckill/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=d(require("../../../../service/location")),n=d(require("../utils/gcj02Towgs84")),i=require("../../../../requests/request"),s=d(require("../../../../service/user")),o=d(require("../../../../service/getWxOpenId.js")),u=require("../../../../utils/util"),c=d(require("../../../../utils/dayjs")),p=require("../../../../service/subscribe.js");function d(t){return t&&t.__esModule?t:{default:t}}var l=[{type:42,tempId:"ViEHnEmXls85Vo9B21QccBAaus69yWrwCklOOv8ySBw"}];Page({data:{open:!1,background:"transparent",page:{page:1,pagesize:4},gasList:[],imei:getApp().globalData.imei,myPosisiton:null,activateId:"oil-sale-2024",eventId:"oneclickoil2024",prizeList:[],rewardPop:null,appoint:!1,isLoaded:!1,processing:"detail",myPrize:[],subscribe:{appoint:{subscribedId:0}},oilStatus:0,forwardInfo:{title:"秒杀不停歇，天天加油券大放送，抢到手软！",imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/seckillfriend.jpg?timestamp="+(0,c.default)().format("YYYYMMDDHHmm"),timelimeimg:"https://z.autoimg.cn/miniprogram_service/wxapp/tool/fuelcharging/seckilltimeline.jpg?timestamp="+(0,c.default)().format("YYYYMMDDHHmm")}},onLoad:function(t){t.activateid&&this.setData({activateId:t.activateid}),this.init(),this.getCopueConfig()},onReady:function(){},onShow:function(){},onShareAppMessage:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.imageUrlResult,path:"/tool-package/pages/fuelcharging/seckill/index"})},onShareTimeline:function(){return getApp().globalShareAction({title:this.data.forwardInfo.title,imageUrl:this.data.forwardInfo.timelimeimg,path:"/tool-package/pages/fuelcharging/seckill/index"})},init:function(){var t=this;return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","pv","wxauto_home_gas_list_pv"),e.prev=1,e.next=4,t.getUserLocation();case 4:if(0!=t.data.myPosisiton.latitude||0!=t.data.myPosisiton.longitude){e.next=6;break}return e.abrupt("return");case 6:t.search(),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(1);case 11:t.initSubscribe();case 12:case"end":return e.stop()}}),r,null,[[1,9]])})))()},initSubscribe:function(){var t=this;return r(e().mark((function r(){var a,n,i,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=getApp().globalData.openid){e.next=5;break}return e.next=4,(0,o.default)();case 4:a=e.sent;case 5:return n=!1,i=l.map((function(e,r){return{platformType:e.type,objId:"",objId2:t.data.myPosisiton?t.data.myPosisiton.cityid:0,objId3:"",receiver:a}})),e.next=9,(0,p.statusBatch)(i);case 9:(s=e.sent).length>0&&(u=s.filter((function(t){return 1==t.isSubscribed}))).length>0&&(t.setData({"subscribe.appoint.subscribedId":u[0].subscribedId}),n=!0),t.setData({open:n});case 12:case"end":return e.stop()}}),r)})))()},getCopueConfig:function(){var t=this;return r(e().mark((function a(){return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.abrupt("return",new Promise(function(){var a=r(e().mark((function r(a,n){var o,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.default.getUser();case 2:return o=e.sent,u={_authtoken:o?o.session:"",_authuid:o?o.userid:0,uuid:t.data.activateId},c={result:{}},e.prev=5,e.next=8,(0,i.getCoupeConf)(u);case 8:0==(c=e.sent).returncode&&c.result&&(t.setData({prizeList:c.result.prizeList,appoint:c.result.appoint,oilStatus:c.result.oilStatus}),c.result.rewardPop&&(t.setData({rewardPop:c.result.rewardPop}),t.initRewardPop(c.result))),e.next=14;break;case 12:e.prev=12,e.t0=e.catch(5);case 14:a(!0),t.setData({isLoaded:!0});case 16:case"end":return e.stop()}}),r,null,[[5,12]])})));return function(t,e){return a.apply(this,arguments)}}()));case 1:case"end":return a.stop()}}),a)})))()},initRewardPop:function(t){var a=this;return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:6==t.rewardPop.type?a.openStep({currentTarget:{dataset:{step:3}}}):a.openStep({currentTarget:{dataset:{step:2,rewardPop:t.rewardPop}}});case 1:case"end":return e.stop()}}),r)})))()},loginSuccessClick:function(){var t=this;return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getCopueConfig();case 2:t.search(),"appoint"!==t.data.processing||t.data.appoint||t.appoint("login");case 4:case"end":return e.stop()}}),r)})))()},appoint:function(t){var a=this;return r(e().mark((function t(){var r,n;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s.default.getUser();case 2:if((r=t.sent)&&r.userid){t.next=7;break}return a.data.processing="appoint",s.default.appLogin({statArgv:{source:0}}),t.abrupt("return");case 7:if(0!=a.data.oilStatus){t.next=10;break}return wx.showToast({icon:"none",title:"还未到预约时间，8:00开始预约哦"}),t.abrupt("return");case 10:if(3!=a.data.oilStatus){t.next=13;break}return r&&a.data.appoint||wx.showToast({icon:"none",title:"啊, 错过啦！明天上午8:00再来吧～"}),t.abrupt("return");case 13:if(!r||!a.data.appoint){t.next=16;break}return wx.showToast({icon:"none",title:"你已预约，等待开奖"}),t.abrupt("return");case 16:n={_authtoken:r.session||"",_authuid:r.userid||0,uuid:a.data.activateId,event:a.data.eventId},(0,i.finishWithCode)(n).then((function(t){0===t.returncode?(a.setData({appoint:!0}),a.openStep({currentTarget:{dataset:{step:1}}})):619===t.returncode?(wx.showToast({icon:"none",title:"你已预约，等待开奖"}),a.setData({appoint:!0})):40101===t.returncode?wx.showToast({icon:"none",title:"还未到预约时间，8:00开始预约哦"}):40102===t.returncode?wx.showToast({icon:"none",title:"啊, 错过啦！明天上午8:00再来吧～"}):wx.showToast({icon:"none",title:t.message||"预约失败"})})).catch((function(t){wx.showToast({icon:"none",title:t.message||"预约失败"})}));case 18:case"end":return t.stop()}}),t)})))()},getUserLocation:function(){var t=this;return r(e().mark((function i(){return e().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.abrupt("return",new Promise(function(){var i=r(e().mark((function r(i,s){var o,u,c,p,d,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o={lat:39.97836392809337,lng:116.3058889521651},e.prev=1,e.next=4,a.default.getLocation();case 4:return 0!=(u=e.sent).latitude&&0!=u.longitude&&(o={lat:u.latitude,lng:u.longitude}),e.next=8,t.myLocation(o);case 8:c=e.sent,p=c.result,d=n.default.wgs84togcj02(o.lng,o.lat),l={address:p.formatted_address||p.cityname,cityid:p.cityid,cityname:p.cityname,latitude:o.lat,longitude:o.lng,gcjLat:d[1],gcjLng:d[0]},t.setData({myPosisiton:l},(function(){i(l)})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),i({});case 18:case"end":return e.stop()}}),r,null,[[1,15]])})));return function(t,e){return i.apply(this,arguments)}}()));case 1:case"end":return i.stop()}}),i)})))()},myLocation:function(t){return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,i.chefuwuGasLocation)(t));case 1:case"end":return e.stop()}}),r)})))()},search:function(){var a=arguments,n=this;return r(e().mark((function r(){var i,o,u,c,p,d,l,f,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.length>0&&void 0!==a[0]?a[0]:1,o=n.data,u=o.myPosisiton,c=u.latitude,p=u.longitude,d=u.cityid,l=o.imei,e.next=4,s.default.getUser();case 4:f=e.sent,g=t(t({},n.data.page),{},{latitude:c,longitude:p,cityid:d,oilcode:"",ordertype:2,gastypes:0,deviceid:l,pcpopclub:f?f.session:""}),1==i?n.setData({gasList:[],"page.page":1,hasMore:!0},(function(){g.page=n.data.page.page,n.searchReq(g)})):n.searchReq(g);case 7:case"end":return e.stop()}}),r)})))()},searchReq:function(t){var e=this;(0,i.chefuwuGasList)(t).then((function(t){if(0==t.returncode&&t.result&&t.result.list){t.result.list=e.handleGasList(t.result.list);var r=e.data.gasList.concat(t.result.list),a=t.result.hasMore;e.setData({gasList:r,hasMore:a})}})).catch((function(){e.setData({hasMore:!1})}))},handleGasList:function(t){return t.map((function(t){return{id:t.id,oil_id:t.oil_id,source:t.source,station_pic:t.station_pic,station_name:t.station_name,distance:t.distance,location:t.location,station_price:t.station_price,discount_price:t.discount_price,tips1:t.tips1,tips2:t.tips2}}))},jumpDetail:function(t){var a=this;return r(e().mark((function r(){var n,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.currentTarget.dataset.id,i={id:n,latitude:0,longitude:0},getApp().AH_STAT.Event.stat("evt","click","wxauto_home_oil_list_click"),e.next=5,s.default.getUser();case 5:if((o=e.sent)&&o.userid){e.next=10;break}return s.default.appLogin({statArgv:{source:0}}),a.data.appoint="detail",e.abrupt("return");case 10:wx.navigateTo({url:"/tool-package/pages/fuelcharging/detail/index?"+(0,u.queryString)(i)});case 11:case"end":return e.stop()}}),r)})))()},jumpOilList:function(){wx.redirectTo({url:"/tool-package/pages/fuelcharging/index"})},onPageScroll:function(t){t.scrollTop>=88?"transparent"==this.data.background&&this.setData({background:"#fff"}):"#fff"==this.data.background&&this.setData({background:"transparent"})},subscribeMe:function(){this.openYuyue({detail:{value:!0}})},openYuyue:function(t){var e=this;t.detail.value?(0,p.subscribeProcess)(l,{cityId:0},(function(){setTimeout((function(){e.initSubscribe()}),500)})):(0,p.cancleBatch)(this.data.subscribe.appoint.subscribedId)},openRule:function(){this.selectComponent("#seckill-intro").show()},openPrize:function(){var t=this;return r(e().mark((function r(){var a,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.selectComponent("#copueList"),e.next=3,s.default.getUser();case 3:if((n=e.sent)&&n.userid){e.next=8;break}return t.data.processing="record",s.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 8:a.show();case 9:case"end":return e.stop()}}),r)})))()},openStep:function(t){var e=t.currentTarget.dataset.step,r=t.currentTarget.dataset.rewardPop,a=this.selectComponent("#seckill-step");a.setData({step:e,rewardPop:r},(function(){a.show()}))},getMyPrizeList:function(){var t=this;return r(e().mark((function a(){var n;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=1,a.abrupt("return",new Promise(function(){var a=r(e().mark((function r(a,o){var u,c,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.default.getUser();case 2:if((u=e.sent)&&u.userid){e.next=8;break}return t.data.processing="record",s.default.appLogin({statArgv:{source:0}}),a(n),e.abrupt("return");case 8:return c={data:{userId:u.userid,pageNo:1,actiKey:t.data.activateId}},n=3,e.prev=10,e.next=13,(0,i.myPrizeList)(c);case 13:(p=e.sent).result&&p.result.length>0&&(n=2,t.setData({myPrize:p.result})),e.next=19;break;case 17:e.prev=17,e.t0=e.catch(10);case 19:a(n);case 20:case"end":return e.stop()}}),r,null,[[10,17]])})));return function(t,e){return a.apply(this,arguments)}}()));case 2:case"end":return a.stop()}}),a)})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/fuelcharging/seckill/index.js'});require("tool-package/pages/fuelcharging/seckill/index.js");$gwx10_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_52 || [];
function gz$gwx10_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toPageEditor'])
Z([3,'i-itembox'])
Z([[7],[3,'item']])
Z([3,'i-info'])
Z([[6],[[7],[3,'item']],[3,'levelicon']])
Z([[6],[[7],[3,'item']],[3,'identitytype']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_52=true;
var x=['./tool-package/pages/i-following/follow-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_52_1()
var oNP=_mz(z,'view',['bindtap',0,'class',1,'data-item',1],[],e,s,gg)
var cOP=_n('view')
_rz(z,cOP,'class',3,e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,4,e,s,gg)){oPP.wxVkey=1
}
var lQP=_v()
_(cOP,lQP)
if(_oz(z,5,e,s,gg)){lQP.wxVkey=1
}
oPP.wxXCkey=1
lQP.wxXCkey=1
_(oNP,cOP)
_(r,oNP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-following/follow-card/index.wxml'] = [$gwx10_XC_52, './tool-package/pages/i-following/follow-card/index.wxml'];else __wxAppCode__['tool-package/pages/i-following/follow-card/index.wxml'] = $gwx10_XC_52( './tool-package/pages/i-following/follow-card/index.wxml' );
	;__wxRoute = "tool-package/pages/i-following/follow-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-following/follow-card/index.js";define("tool-package/pages/i-following/follow-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../../utils/debounce.js")),n=require("../../../../service/follow.js"),a=i(require("../../../../requests/request"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{item:Object},data:{},pageLifetimes:{show:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r.backRefershStatus){e.next=5;break}return e.next=3,(0,n.followQueryStatus)(r.data.item.memberid);case 3:e.sent,r.backRefershStatus=!1;case 5:case"end":return e.stop()}}),t)})))()}},methods:{toPageEditor:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,i,o,c,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.currentTarget.dataset.item,i=n.authorid,o=n.memberid,c=n.identitytype,s=!1,u="",![0,37].includes(c)){e.next=10;break}return e.next=6,a.default.userInfoBatch({data:{source:"attention_list",userIds:o}});case 6:e.sent.result.length?(s=!0,u="/factory-package/pages/brandhome/index?openfrom=myfollow&brandUserId=".concat(o)):u="/tool-package/pages/editor/index?authorid=".concat(i,"&memberid=").concat(o,"&identitytype=").concat(c),e.next=11;break;case 10:u="/tool-package/pages/editor/index?authorid=".concat(i,"&memberid=").concat(o,"&identitytype=").concat(c);case 11:wx.navigateTo({url:u}),this.backRefershStatus=!0,s&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_my_following_brandhome_click",{brandUserId:o});case 14:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),cancelFollowClick:(0,r.default)((function(e){var t=this;wx.showModal({title:"是否取消关注",success:function(r){r.confirm&&t.handleFollowInfo(e,2)}})}),300),confirmFollowClick:(0,r.default)((function(e){this.handleFollowInfo(e,1)}),300),handleFollowInfo:function(r,a){var i=this;return t(e().mark((function t(){var o,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.currentTarget.dataset.item,e.next=3,(0,n.followAction)(a,o.memberid);case 3:c=e.sent,s={bizId:0,bizType:0,authorId:o.authorid,memberId:o.memberid,identityType:o.identitytype},1===a&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",s),2===a&&(c||i.triggerEvent("unfollow",o.memberid),getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",s));case 7:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/i-following/follow-card/index.js'});require("tool-package/pages/i-following/follow-card/index.js");$gwx10_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_53 || [];
function gz$gwx10_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'i-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'unfollow'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_53=true;
var x=['./tool-package/pages/i-following/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_53_1()
var tSP=_mz(z,'page-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,tSP)
var eTP=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var xWP=_v()
_(eTP,xWP)
var oXP=function(cZP,fYP,h1P,gg){
var c3P=_mz(z,'follow-card',['bind:unfollow',6,'item',1],[],cZP,fYP,gg)
_(h1P,c3P)
return h1P
}
xWP.wxXCkey=4
_2z(z,4,oXP,e,s,gg,xWP,'item','index','index')
var bUP=_v()
_(eTP,bUP)
if(_oz(z,8,e,s,gg)){bUP.wxVkey=1
var o4P=_n('app-nodata')
_(bUP,o4P)
}
var oVP=_v()
_(eTP,oVP)
if(_oz(z,9,e,s,gg)){oVP.wxVkey=1
var l5P=_mz(z,'app-load-more',['endText',10,'loadEnd',1],[],e,s,gg)
_(oVP,l5P)
}
bUP.wxXCkey=1
bUP.wxXCkey=3
oVP.wxXCkey=1
oVP.wxXCkey=3
_(r,eTP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-following/index.wxml'] = [$gwx10_XC_53, './tool-package/pages/i-following/index.wxml'];else __wxAppCode__['tool-package/pages/i-following/index.wxml'] = $gwx10_XC_53( './tool-package/pages/i-following/index.wxml' );
	;__wxRoute = "tool-package/pages/i-following/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-following/index.js";define("tool-package/pages/i-following/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=s(require("../../../requests/request.js")),r=s(require("../../../service/user.js")),i=s(require("../../../config.js"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e){return(e=e.replace("v","")).split(".").map((function(e){return e.length>1?e.split("")[0]:e})).join(".")}Page({data:{networkAwait:!0,networkFailed:!1,pageId:0,pageIndex:1,pageSize:100,pageList:[],pageLoading:!1,pageEnd:!1},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_my_following_pv"),this.getFollowList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getFollowList(1)},unfollow:function(e){var t=e.detail,n=this.data.pageList;n=n.filter((function(e){return e.memberid!==t})),this.setData({pageList:n})},getFollowList:function(){var s=arguments,p=this;return a(e().mark((function a(){var c,l,g,d,f,w,h,m,v,b,k,L,x,F,_,q;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c=s.length>0&&void 0!==s[0]?s[0]:0,l=p.data,g=l.pageId,d=l.pageIndex,f=l.pageSize,w=l.pageList,h=l.pageLoading,m=l.pageEnd,!(c<2&&(m||h))){e.next=4;break}return e.abrupt("return");case 4:return 2===c&&(g=0,d=1,w=[]),p.setData({pageLoading:!0}),v=r.default.getUser(),e.prev=7,e.next=10,o.default.getUserFollowing({data:{ver:u(i.default.statAppVersion),did:getApp().globalData.openid,oprtype:c,pageid:g,pagesize:f,pcpopclub:v.session,auth:v.session,fields:"fanscount,followcount"}});case 10:if(!(b=e.sent).returncode&&b.result){e.next=13;break}throw b;case 13:k=b.result,L=k.pageid,x=k.data,F=k.isloadmore,_=(x||[]).map((function(e){return e.workscount=e.workscount||0,e.fanscount=e.fanscount||0,10===e.identitytype&&(e.levelicon=""),1===e.identitytype&&(e.levelicon="https://s.autoimg.cn/miniprogram/miniProgramNew/news/edit_auth.png"),n(n({},e),{},{workscountFormat:e.workscount>1e4?"".concat((e.workscount/1e4).toFixed(1),"万"):e.workscount,fanscountFormat:e.fanscount>1e4?"".concat((e.fanscount/1e4).toFixed(1),"万"):e.fanscount})})),q=[].concat(t(w),t(_)),p.setData({pageId:L,pageIndex:F?d+1:d,pageList:q,pageEnd:!F,pageLoading:!1,networkAwait:!1}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(7),console.error(e.t0),p.setData({pageEnd:!0,pageLoading:!1,networkFailed:0===c});case 23:return e.prev=23,2===c&&wx.stopPullDownRefresh(),e.finish(23);case 26:case"end":return e.stop()}}),a,null,[[7,19,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/i-following/index.js'});require("tool-package/pages/i-following/index.js");$gwx10_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_54 || [];
function gz$gwx10_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z(z[0])
Z([3,'兴趣爱好'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_54=true;
var x=['./tool-package/pages/i-hobby/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_54_1()
var t7P=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,t7P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-hobby/index.wxml'] = [$gwx10_XC_54, './tool-package/pages/i-hobby/index.wxml'];else __wxAppCode__['tool-package/pages/i-hobby/index.wxml'] = $gwx10_XC_54( './tool-package/pages/i-hobby/index.wxml' );
	;__wxRoute = "tool-package/pages/i-hobby/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-hobby/index.js";define("tool-package/pages/i-hobby/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../requests/request")),o=i(require("../../../service/user"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){this.getHobbyList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},clickSave:(e=r(n().mark((function e(){var t,r,i,s,c,u,l;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=o.default.getUser()){e.next=4;break}return o.default.authorizelogin(),e.abrupt("return");case 4:return r=this.data.list,i=r.filter((function(e){return e.checked})),s=i.map((function(e){return e.tagid})),e.prev=7,c={_appid:"minipro",_nosignparams:"_v,_appid",uc_ticket:t.session,tagIds:s.join(",")},e.next=11,a.default.saveHobby({data:c});case 11:if(u=e.sent,console.log(u),0==u.returncode){e.next=15;break}throw u;case 15:wx.showToast({title:"保存成功",icon:"none",duration:1e3}),(l=getCurrentPages())[l.length-2]._saveHobbyState=!0,setTimeout((function(){wx.navigateBack({delta:1})}),1e3),e.next=26;break;case 22:e.prev=22,e.t0=e.catch(7),console.log(e.t0),wx.showToast({title:"保存失败",icon:"none"});case 26:case"end":return e.stop()}}),e,this,[[7,22]])}))),function(){return e.apply(this,arguments)}),getHobbyList:function(e){var t=this;return r(n().mark((function e(){var r,o,i;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={_appid:"test"},e.prev=1,e.next=4,a.default.getHobbyList({data:r});case 4:if(o=e.sent,console.log(o),0==o.returncode){e.next=8;break}throw o;case 8:i=o.result.taglist,t.setData({list:i}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(1),console.log(e.t0);case 15:case"end":return e.stop()}}),e,null,[[1,12]])})))()},selectHobby:function(e){var n=this,r=e.currentTarget.dataset.index,a=this.data.list,o="list[".concat(r,"].checked");this.setData(t({},o,!a[r].checked),(function(){if(a.map((function(e){return e.checked})).filter((function(e){return e})).length>10)return n.setData(t({},o,!1)),void wx.showToast({title:"最多只能选择10个兴趣哦!",icon:"none"})}))}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/i-hobby/index.js'});require("tool-package/pages/i-hobby/index.js");$gwx10_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_55 || [];
function gz$gwx10_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'my-inquiry'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'inquiry'])
Z(z[1])
Z([3,'tabSwitchBind'])
Z([[7],[3,'tabSwitchKey']])
Z([[7],[3,'tabSwitch']])
Z([[2,'>'],[[6],[[7],[3,'tabSwitch']],[3,'length']],[1,0]])
Z([3,'swiperChange'])
Z([3,'page-swiper'])
Z([[7],[3,'tabSwitchIndex']])
Z(z[7])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'tabId']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tabId']],[[7],[3,'tabSwitchKey']]])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_55=true;
var x=['./tool-package/pages/i-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_55_1()
var b9P=_n('view')
_rz(z,b9P,'class',0,e,s,gg)
var xAQ=_mz(z,'app-navigation',['back',1,'background',1,'from',2,'home',3],[],e,s,gg)
_(b9P,xAQ)
var oBQ=_mz(z,'inquiry-tab',['bind:tabSwitch',5,'switchKey',1,'switchs',2],[],e,s,gg)
_(b9P,oBQ)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,8,e,s,gg)){o0P.wxVkey=1
var fCQ=_mz(z,'swiper',['bindchange',9,'class',1,'current',2],[],e,s,gg)
var cDQ=_v()
_(fCQ,cDQ)
var hEQ=function(cGQ,oFQ,oHQ,gg){
var aJQ=_mz(z,'inquiry-list',['tabId',14,'tabShow',1],[],cGQ,oFQ,gg)
_(oHQ,aJQ)
return oHQ
}
cDQ.wxXCkey=4
_2z(z,12,hEQ,e,s,gg,cDQ,'item','index','index')
_(o0P,fCQ)
}
o0P.wxXCkey=1
o0P.wxXCkey=3
_(r,b9P)
var tKQ=_n('app-inquiry')
_rz(z,tKQ,'id',16,e,s,gg)
_(r,tKQ)
var eLQ=_n('app-privacy-setting')
_rz(z,eLQ,'id',17,e,s,gg)
_(r,eLQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/index.wxml'] = [$gwx10_XC_55, './tool-package/pages/i-inquiry/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/index.wxml'] = $gwx10_XC_55( './tool-package/pages/i-inquiry/index.wxml' );
	;__wxRoute = "tool-package/pages/i-inquiry/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-inquiry/index.js";define("tool-package/pages/i-inquiry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../requests/request.js")),n=r(require("../../../service/user.js")),i=r(require("../../../utils/debounce.js"));function r(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData.navigationBarHeight;Page({data:{navigationHeight:o,networkAwait:!0,networkFailed:!1,tabs:[{key:"inquiry",value:"询价"},{key:"order",value:"订单"},{key:"quotation",value:"报价单"}],tabSwitch:[],tabSwitchKey:0,tabSwitchIndex:0,carList:[],pageSize:5,tocreatedtime:0,pageEnd:!1,pageLoading:!1},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_my_send_xj_page_pv",e),this.getInquiryList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},switchTabChange:(0,i.default)((function(e){var t=e.detail.current;if("order"===t)wx.navigateTo({url:"/view/wxpay/h5/index?pvEvent=auto_mini_mine_my_order_pv&returnUrl=".concat(encodeURIComponent("https://dealer.m.autohome.com.cn/jiajiago/orderList"))});else if("quotation"===t){var a=n.default.getUser(),i="https://dealer.m.autohome.com.cn/buycarnoworry/pricelist?mini=1#".concat(a.phone);wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent(i))})}}),300),tabSwitchBind:(0,i.default)((function(e){var t=this.data.tabSwitch.map((function(e){return e.tabId})).indexOf(e.detail);this.setData({tabSwitchKey:e.detail,tabSwitchIndex:t})}),300),swiperChange:function(e){var t=e.detail.current,a=this.data.tabSwitch;this.setData({tabSwitchKey:a[t].tabId})},getInquiryList:function(){var i=this;return t(e().mark((function t(){var r,o,u,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=n.default.getUser(),o={data:{pcpopclub:r.session,tabid:0,pageSize:5,clienttype:1}},e.prev=2,e.next=5,a.default.getInquiryList(o);case 5:if(!(u=e.sent).returncode&&u.result){e.next=8;break}throw u;case 8:c=u.result.tabList,s=c.filter((function(e){return 0===e.tabId||1===e.tabId||2===e.tabId})),i.setData({tabSwitchKey:s[0].tabId,tabSwitch:s}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(2),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[2,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/i-inquiry/index.js'});require("tool-package/pages/i-inquiry/index.js");$gwx10_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_56 || [];
function gz$gwx10_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'carItem'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dealerInfo']],[[6],[[6],[[7],[3,'item']],[3,'dealerInfo']],[3,'name']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'subTitleFormat']],[3,'length']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tabId']],[1,1]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tabId']],[1,3]],[[2,'==='],[[6],[[7],[3,'item']],[3,'tabId']],[1,6]]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_56=true;
var x=['./tool-package/pages/i-inquiry/inquiry-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_56_1()
var oNQ=_n('view')
_rz(z,oNQ,'class',0,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,1,e,s,gg)){xOQ.wxVkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,2,e,s,gg)){oPQ.wxVkey=1
}
var fQQ=_v()
_(oNQ,fQQ)
if(_oz(z,3,e,s,gg)){fQQ.wxVkey=1
}
var cRQ=_v()
_(oNQ,cRQ)
if(_oz(z,4,e,s,gg)){cRQ.wxVkey=1
}
xOQ.wxXCkey=1
oPQ.wxXCkey=1
fQQ.wxXCkey=1
cRQ.wxXCkey=1
_(r,oNQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/inquiry-item/index.wxml'] = [$gwx10_XC_56, './tool-package/pages/i-inquiry/inquiry-item/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/inquiry-item/index.wxml'] = $gwx10_XC_56( './tool-package/pages/i-inquiry/inquiry-item/index.wxml' );
	;__wxRoute = "tool-package/pages/i-inquiry/inquiry-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-inquiry/inquiry-item/index.js";define("tool-package/pages/i-inquiry/inquiry-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var e="xs_iOS_9999999999_XCXWDXJZCXJ_0000_eWM1CDYP",n="xs_iOS_9999999999_XCXWDXJZCGZ_0000_6ZIjX0s7";Component({properties:{index:Number,item:Object},data:{current:"A"},methods:{toPageInquiryClick:(0,i.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:e,position:this.data.index}),getApp().inquiry({linkid:e,from:"myinquiry"})}),300),toPageValuationClick:(0,i.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:n,position:this.data.index}),wx.navigateTo({url:"/package/tools/valuation/index?linkId=".concat(n)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/i-inquiry/inquiry-item/index.js'});require("tool-package/pages/i-inquiry/inquiry-item/index.js");$gwx10_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_57 || [];
function gz$gwx10_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindScrollToLower'])
Z([3,'page-swiper'])
Z([1,true])
Z([3,'transparent'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'carList'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,3]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_57=true;
var x=['./tool-package/pages/i-inquiry/inquiry-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_57_1()
var oTQ=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'scrollY',1],[],e,s,gg)
var cUQ=_mz(z,'page-loading',['background',3,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(oTQ,cUQ)
var oVQ=_n('view')
_rz(z,oVQ,'hidden',7,e,s,gg)
var aXQ=_n('view')
_rz(z,aXQ,'class',8,e,s,gg)
var eZQ=_v()
_(aXQ,eZQ)
var b1Q=function(x3Q,o2Q,o4Q,gg){
var c6Q=_mz(z,'inquiry-item',['index',11,'item',1],[],x3Q,o2Q,gg)
_(o4Q,c6Q)
return o4Q
}
eZQ.wxXCkey=4
_2z(z,9,b1Q,e,s,gg,eZQ,'item','index','index')
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,13,e,s,gg)){tYQ.wxVkey=1
var h7Q=_mz(z,'app-load-more',['endText',14,'loadEnd',1],[],e,s,gg)
_(tYQ,h7Q)
}
tYQ.wxXCkey=1
tYQ.wxXCkey=3
_(oVQ,aXQ)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,16,e,s,gg)){lWQ.wxVkey=1
var o8Q=_n('list-nodata')
_rz(z,o8Q,'text',17,e,s,gg)
_(lWQ,o8Q)
}
lWQ.wxXCkey=1
lWQ.wxXCkey=3
_(oTQ,oVQ)
_(r,oTQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.wxml'] = [$gwx10_XC_57, './tool-package/pages/i-inquiry/inquiry-list/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.wxml'] = $gwx10_XC_57( './tool-package/pages/i-inquiry/inquiry-list/index.wxml' );
	;__wxRoute = "tool-package/pages/i-inquiry/inquiry-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-inquiry/inquiry-list/index.js";define("tool-package/pages/i-inquiry/inquiry-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=o(require("../../../../requests/request.js")),s=o(require("../../../../service/user.js")),n=o(require("../../../../utils/dayjs.js"));function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{tabId:{type:Number,value:0},tabShow:{type:Boolean,value:!1,observer:"changeTabClick"}},data:{networkAwait:!0,networkFailed:!1,tocreatedtime:"",pageSize:5,pageList:[]},lifetimes:{attached:function(){this.data.tabShow&&this.getBaseData()},detached:function(){this.__observerName&&this.__observerName.disconnect()}},methods:{changeTabClick:function(e){e&&this.getBaseData()},bindScrollToLower:function(){this.getInquiryList(1)},getBaseData:function(){this.data.pageList.length>0||this.getInquiryList(0)},getInquiryList:function(){var o=arguments,u=this;return a(e().mark((function a(){var c,l,d,p,b,g,h,m,_,v,f,w,T;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c=o.length>0&&void 0!==o[0]?o[0]:0,l=u.data,d=l.tabId,p=l.pageList,b=l.pageEnd,g=l.pageSize,h=l.pageLoading,m=l.tocreatedtime,!(c<2&&(b||h))){e.next=5;break}return console.log("正在加载中"),e.abrupt("return");case 5:return[0,2].includes(c)&&(m=0,p=[]),u.setData({pageLoading:!0}),_=s.default.getUser(),v={data:{pcpopclub:_.session,tabid:d,pagesize:g,clienttype:1}},0!==m&&(v.data.tocreatedtime=m),e.prev=10,e.next=13,i.default.getInquiryList(v);case 13:if(!(f=e.sent).returncode&&f.result){e.next=16;break}throw f;case 16:w=f.result.orderList,T=w.map((function(e){var t,a=[];return e.subTitle&&(a=e.subTitle.split("：")),t=(0,n.default)(e.createdTime).format("YYYY-MM-DD HH:mm:ss"),r(r({},e),{},{subTitleFormat:a,createdTimeFormat:t})})),u.setData({pageList:[].concat(t(p),t(T)),tocreatedtime:T.length?T[T.length-1].createdTime:0,pageEnd:!(T.length>=5),pageLoading:!1,networkAwait:!1},(function(){u.openObserver()})),e.next=26;break;case 21:e.prev=21,e.t0=e.catch(10),console.error(e.t0),u.setData({pageEnd:!0,pageLoading:!1}),[0,2].includes(c)&&u.setData({pageList:[]});case 26:case"end":return e.stop()}}),a,null,[[10,21]])})))()},openObserver:function(){var e=this;this.__observerName&&this.__observerName.disconnect(),setTimeout((function(){e.__observerName=e.createIntersectionObserver({thresholds:[0],observeAll:!0}),e.__observerName.relativeToViewport({bottom:-30}).observe(".inquiry__item",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,r=t.index,a=t.item;1===a.tabId&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:"xs_iOS_9999999999_XCXWDXJZCXJ_0000_eWM1CDYP",position:r}),[3,6].includes(a.tabId)&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:"xs_iOS_9999999999_XCXWDXJZCGZ_0000_6ZIjX0s7",position:r})}}))}),500)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/i-inquiry/inquiry-list/index.js'});require("tool-package/pages/i-inquiry/inquiry-list/index.js");$gwx10_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_58 || [];
function gz$gwx10_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_58=true;
var x=['./tool-package/pages/i-inquiry/inquiry-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_58_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/inquiry-tab/index.wxml'] = [$gwx10_XC_58, './tool-package/pages/i-inquiry/inquiry-tab/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/inquiry-tab/index.wxml'] = $gwx10_XC_58( './tool-package/pages/i-inquiry/inquiry-tab/index.wxml' );
	;__wxRoute = "tool-package/pages/i-inquiry/inquiry-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-inquiry/inquiry-tab/index.js";define("tool-package/pages/i-inquiry/inquiry-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{switchs:Array,switchKey:String},data:{},methods:{onTab:function(t){var e=t.currentTarget.dataset.key;this.setData({switchKey:e}),this.triggerEvent("tabSwitch",e)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/i-inquiry/inquiry-tab/index.js'});require("tool-package/pages/i-inquiry/inquiry-tab/index.js");$gwx10_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_59 || [];
function gz$gwx10_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live__interaction__gift'])
Z([[2,'&&'],[[6],[[7],[3,'renderItems']],[3,'length']],[[6],[[6],[[7],[3,'renderItems']],[1,0]],[3,'explainId']]])
Z([[2,'&&'],[[6],[[7],[3,'renderItems']],[3,'length']],[[6],[[6],[[7],[3,'renderItems']],[1,0]],[3,'giftId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_59=true;
var x=['./tool-package/pages/live-room/components/animation-explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_59_1()
var lAR=_n('view')
_rz(z,lAR,'class',0,e,s,gg)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,1,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(lAR,tCR)
if(_oz(z,2,e,s,gg)){tCR.wxVkey=1
}
aBR.wxXCkey=1
tCR.wxXCkey=1
_(r,lAR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/animation-explain/index.wxml'] = [$gwx10_XC_59, './tool-package/pages/live-room/components/animation-explain/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/animation-explain/index.wxml'] = $gwx10_XC_59( './tool-package/pages/live-room/components/animation-explain/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/animation-explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/animation-explain/index.js";define("tool-package/pages/live-room/components/animation-explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../../@babel/runtime/helpers/toConsumableArray"),i=(e=require("../../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({options:{pureDataPattern:/^_/},properties:{items:{type:Array,value:[],observer:function(e){if(e.length){var i=this.data._explainItems;this.data._explainItems=function(e){if(0==e.length)return[];var t=[];return e.map((function(e){-1==t.map((function(e){return e.messageId})).indexOf(e.messageId)&&t.push(e)})),t}([].concat(n(i),n(e.map((function(e){return t({messageId:e.messageId},e.contentInfo)}))))),this.renderBlock()}}}},lifetimes:{detached:function(){this.__countTimer&&clearTimeout(this.__countTimer)}},data:{_explainItems:[],_renderItems:[],renderItems:[]},methods:{renderBlock:function(){var e=this,t=this.data,n=t._renderItems,i=t._explainItems;if(i.length&&!n.length){var r=i[0];if(r.explainId){var a=i.filter((function(e){return e.explainId===r.explainId}));this.data._renderItems=a,this.data._explainItems=i.filter((function(e){return e.explainId!==r.explainId})),this.setData({renderItems:a},(function(){e.countDownClear()}))}if(r.giftId){var s=i.filter((function(e){return e.giftId===r.giftId}));this.data._renderItems=s,this.data._explainItems=i.filter((function(e){return e.giftId!==r.giftId})),this.setData({renderItems:s},(function(){e.countDownClear()}))}}},countDownClear:function(){var e=this;this.__countTimer&&clearTimeout(this.__countTimer),this.__countTimer=setTimeout((function(){e.setData({renderItems:[]},(function(){clearTimeout(e.__countTimer),e.data._renderItems=[],e.renderBlock()}))}),2100)},addClick:(0,i.default)((function(){var e=this.data.renderItems[0],t={objectName:"AHLS:EXPLAINMSG",explainIdData:{explainType:1,explainId:e.explainId,explainName:e.explainName,explainUrl:e.explainUrl,explainUrlMini:e.explainUrlMini}};this.triggerEvent("call",t)}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/animation-explain/index.js'});require("tool-package/pages/live-room/components/animation-explain/index.js");$gwx10_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_60 || [];
function gz$gwx10_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live__interaction__join'])
Z([[2,'&&'],[[7],[3,'joinMessage']],[[7],[3,'isFollow']]])
Z([[2,'&&'],[[7],[3,'joinMessage']],[[7],[3,'isAnchor']]])
Z([[7],[3,'isAnchor']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_60=true;
var x=['./tool-package/pages/live-room/components/animation-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_60_1()
var bER=_n('view')
_rz(z,bER,'class',0,e,s,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,1,e,s,gg)){oFR.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){oFR.wxVkey=2
var xGR=_v()
_(oFR,xGR)
if(_oz(z,3,e,s,gg)){xGR.wxVkey=1
}
xGR.wxXCkey=1
}
oFR.wxXCkey=1
_(r,bER)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/animation-join/index.wxml'] = [$gwx10_XC_60, './tool-package/pages/live-room/components/animation-join/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/animation-join/index.wxml'] = $gwx10_XC_60( './tool-package/pages/live-room/components/animation-join/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/animation-join/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/animation-join/index.js";define("tool-package/pages/live-room/components/animation-join/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/toConsumableArray");function a(){return s.apply(this,arguments)}function s(){return(s=n(t().mark((function e(){var n,r,a,s,i,o,c,u,l,h,p=arguments;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=p.length>0&&void 0!==p[0]?p[0]:[],!(r=n.length)){e.next=11;break}return a=n[0].contentInfo,s=a.extra,i=a.type,o=a.user,c=o.name,u="".concat(c," 加入直播间"),l=s.isAnchor,s.interactionInfo,h=56===parseInt(i),r>1&&(u="".concat(c,"等").concat(r,"人加入直播间")),h&&(c.length>5&&(c="".concat(c.substring(0,4),"...")),u="".concat(c,"闪亮登场")),e.abrupt("return",{message:u,isAnchor:parseInt(l),isFollow:h});case 11:return e.abrupt("return",{});case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}Component({options:{pureDataPattern:/^_/},properties:{text:{type:String,value:""},items:{type:Array,value:[],observer:function(e){if(e.length>0&&(e=e.filter((function(e){if(56===parseInt(e.contentInfo.type))return e}))),!(e.length<=0)){var t=this.data._joinItems;this.data._joinItems=[].concat(r(t),r(e)),this.renderBlock()}}}},data:{_joinItems:[],_renderItems:[],joinMessage:"",isAnchor:!1,isFollow:!1},methods:{renderBlock:(e=n(t().mark((function e(){var n,r,s,i,o,c,u,l=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.joinMessage,s=n._joinItems){e.next=3;break}return e.abrupt("return");case 3:if(!r){e.next=5;break}return e.abrupt("return");case 5:return e.next=7,a(s);case 7:i=e.sent,o=i.message,c=i.isAnchor,u=i.isFollow,this.data._joinItems=[],this.setData({joinMessage:o,isAnchor:c,isFollow:u},(function(){l.countDownClear()}));case 13:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),countDownClear:function(){var e=this;this.__countTimer&&clearTimeout(this.__countTimer),this.__countTimer=setTimeout((function(){e.setData({joinMessage:""},(function(){clearTimeout(e.__countTimer)}))}),2100)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/animation-join/index.js'});require("tool-package/pages/live-room/components/animation-join/index.js");$gwx10_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_61 || [];
function gz$gwx10_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,3]])
Z([a,[3,'live__playering '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]],[1,'live__playering1'],[1,'live__playering2']]])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,1]])
Z([3,'fullScreenChangeClick'])
Z([3,'netStatusClick'])
Z([3,'stateChangeClick'])
Z([3,'live__player__video'])
Z([3,'livePlayer'])
Z([3,'30'])
Z([3,'10'])
Z([3,'live'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]],[1,'contain'],[1,'fillCrop']])
Z([[6],[[7],[3,'itemdata']],[3,'liveFlvUrl']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]])
Z([[7],[3,'compReady']])
Z([3,'live__interaction'])
Z([3,'live__interaction__option live__interaction__gift'])
Z([3,'liveSendMessageClick'])
Z([[7],[3,'userExplainItems2']])
Z(z[17])
Z([[7],[3,'userExplainItems']])
Z([[7],[3,'userJoinItems']])
Z([[7],[3,'userJoinMessage']])
Z([3,'live__interaction__middle'])
Z([[7],[3,'lawNumber']])
Z([[7],[3,'liveNewMessageLength']])
Z([3,'live__interaction__options live__interaction__car'])
Z([[7],[3,'floatLinkObj']])
Z([[6],[[7],[3,'goodsList']],[1,0]])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'memberId']])
Z([3,'callMessageClick'])
Z([3,'likeSendMessageClick'])
Z([3,'sendMessageClick'])
Z([3,'goodsClick'])
Z([[6],[[7],[3,'goodsList']],[3,'length']])
Z([[7],[3,'userMuted']])
Z([[7],[3,'relationStatus']])
Z([[2,'||'],[[7],[3,'userLikeCountFormat']],[[6],[[7],[3,'itemdata']],[3,'liveClapCountFormat']]])
Z([[6],[[7],[3,'itemdata']],[3,'roomStatus']])
Z(z[14])
Z(z[36])
Z(z[17])
Z([3,'liveRelation'])
Z(z[17])
Z([3,'liveGifts'])
Z([[6],[[7],[3,'itemdata']],[3,'roomId']])
Z([3,'keyboardClick'])
Z(z[17])
Z([3,'commentBox'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_61=true;
var x=['./tool-package/pages/live-room/components/channel-living/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_61_1()
var fIR=_v()
_(r,fIR)
if(_oz(z,0,e,s,gg)){fIR.wxVkey=1
}
var hKR=_n('view')
_rz(z,hKR,'class',1,e,s,gg)
var oLR=_v()
_(hKR,oLR)
if(_oz(z,2,e,s,gg)){oLR.wxVkey=1
var oNR=_mz(z,'live-player',['autoplay',-1,'bindfullscreenchange',3,'bindnetstatus',1,'bindstatechange',2,'class',3,'id',4,'maxCache',5,'minCache',6,'mode',7,'objectFit',8,'src',9],[],e,s,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,13,e,s,gg)){lOR.wxVkey=1
}
lOR.wxXCkey=1
_(oLR,oNR)
}
var cMR=_v()
_(hKR,cMR)
if(_oz(z,14,e,s,gg)){cMR.wxVkey=1
var aPR=_n('view')
_rz(z,aPR,'class',15,e,s,gg)
var tQR=_n('view')
_rz(z,tQR,'class',16,e,s,gg)
var eRR=_mz(z,'animation-explain',['bind:call',17,'items',1],[],e,s,gg)
_(tQR,eRR)
var bSR=_mz(z,'animation-explain',['bind:call',19,'items',1],[],e,s,gg)
_(tQR,bSR)
_(aPR,tQR)
var oTR=_mz(z,'animation-join',['items',21,'text',1],[],e,s,gg)
_(aPR,oTR)
var xUR=_n('view')
_rz(z,xUR,'class',23,e,s,gg)
var oVR=_v()
_(xUR,oVR)
if(_oz(z,24,e,s,gg)){oVR.wxVkey=1
var fWR=_v()
_(oVR,fWR)
if(_oz(z,25,e,s,gg)){fWR.wxVkey=1
}
fWR.wxXCkey=1
}
var cXR=_n('view')
_rz(z,cXR,'class',26,e,s,gg)
var hYR=_v()
_(cXR,hYR)
if(_oz(z,27,e,s,gg)){hYR.wxVkey=1
}
var oZR=_mz(z,'live-series',['itemdata',28,'memberId',1],[],e,s,gg)
_(cXR,oZR)
hYR.wxXCkey=1
_(xUR,cXR)
oVR.wxXCkey=1
_(aPR,xUR)
var c1R=_mz(z,'live-operation',['bind:call',30,'bind:like',1,'bind:send',2,'bind:series',3,'goodsNum',4,'isMuted',5,'isRelation',6,'likeCount',7,'roomStatus',8],[],e,s,gg)
_(aPR,c1R)
_(cMR,aPR)
}
oLR.wxXCkey=1
cMR.wxXCkey=1
cMR.wxXCkey=3
_(r,hKR)
var cJR=_v()
_(r,cJR)
if(_oz(z,39,e,s,gg)){cJR.wxVkey=1
var o2R=_v()
_(cJR,o2R)
if(_oz(z,40,e,s,gg)){o2R.wxVkey=1
var l3R=_mz(z,'live-relation',['bind:call',41,'id',1],[],e,s,gg)
_(o2R,l3R)
}
var a4R=_mz(z,'live-gift',['bind:call',43,'id',1,'liveId',2],[],e,s,gg)
_(cJR,a4R)
var t5R=_mz(z,'comment-box',['bind:call',46,'bind:submit',1,'id',2],[],e,s,gg)
_(cJR,t5R)
o2R.wxXCkey=1
o2R.wxXCkey=3
}
fIR.wxXCkey=1
cJR.wxXCkey=1
cJR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel-living/index.wxml'] = [$gwx10_XC_61, './tool-package/pages/live-room/components/channel-living/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel-living/index.wxml'] = $gwx10_XC_61( './tool-package/pages/live-room/components/channel-living/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel-living/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel-living/index.js";define("tool-package/pages/live-room/components/channel-living/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=l(require("../../../../../requests/request.js")),i=l(require("../../../../../utils/debounce.js")),s=l(require("../../../../../utils/util.js")),o=l(require("../../../../../service/user.js")),u=require("../../../../../utils/city"),c=l(require("../common-behavior"));function l(e){return e&&e.__esModule?e:{default:e}}var d,f=[19,56];function m(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e(t).map((function(e){if(e.messageId="message_".concat(e.senderUserId,"_").concat(e.messageId),e.contentInfo=JSON.parse(e.content),e.contentInfo.content&&(e.contentInfo.content=e.contentInfo.content.replace(/[\n]/g,"")),"RC:TxtMsg"===e.objectName&&e.contentInfo.user&&e.contentInfo.user.color&&(e.contentInfo.user.color=e.contentInfo.user.color.replace("0x","#")),f.includes(e.contentInfo.type)&&(e.contentInfo.user.name=(0,u.replaceInStrCity)(e.contentInfo.user.name),e.contentInfo.content="来了"),e.contentInfo.extra){var t="string"==typeof e.contentInfo.extra?JSON.parse(e.contentInfo.extra):e.contentInfo.extra;t.interactionInfo&&(e.interactionInfo=t.interactionInfo.split(",")),e.contentInfo.extra=t}return e})).filter((function(e){return["AHLS:LikeMsg","RC:TxtMsg","AHLS:DEEDMSG","AHLS:EXPLAINMSG","AHLS:GiftMsg"].includes(e.objectName)})).reverse()}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.length;if(t){var r=e[0].contentInfo.user.name;return t>1&&(r="".concat(r,"等").concat(t,"人")),"".concat(r," 来了")}return""}function h(e){return["https://live-quotation.autohome.com.cn/final-price","https://quickapp-h5.autohome.com.cn/butie"].findIndex((function(t){return e.includes(t)}))}function g(e){return v.apply(this,arguments)}function v(){return(v=a(r().mark((function e(t){var a,i;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],e.prev=1,e.next=4,n.default.getLiveRmList({data:{roomId:t}});case 4:if(0===(i=e.sent).returncode&&i.result&&i.result.length){e.next=7;break}throw i;case 7:a=i.result,e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),0!==e.t0.returncode&&console.log("--获取删除弹幕列表报错---\x3e",e.t0);case 13:return e.prev=13,e.abrupt("return",a);case 16:case"end":return e.stop()}}),e,null,[[1,10,13,16]])})))).apply(this,arguments)}Component({behaviors:[c.default],options:{pureDataPattern:/^_/},properties:{blockShow:{type:Boolean,value:!1},itemdata:{type:Object,optionalTypes:[null,Object]}},data:{_isDetached:!1,_messageTimer:0,_likeTimes:0,compReady:!1,danmuSwitch:getApp().globalData.liveRoomDanmuSwitch,navigationBarHeight:0,interactionTranslateY:0,isFullScreen:!1,liveCount:0,lawNumber:"",oldestMessageId:"0:0:0",userExplainItems:[],userJoinItems:[],userJoinMessage:"",userLikeCount:0,userLikeCountFormat:"",liveMessageScrollAutoDisable:!0,liveNewMessageLength:0,liveMessageList:[],userMuted:!1,relationStatus:!1,scrollY:!0,delMessage:[],showGiftNum:0,userInteractions:null,floatLinkObj:null,scrollToView:""},lifetimes:{attached:function(){var e=this;this.setData({userLikeCount:this.data.itemdata.liveClapCount,navigationBarHeight:getApp().globalData.navigationBarHeight});var t=getCurrentPages();this.$page=t[t.length-1],this.livePlayer=wx.createLivePlayerContext("livePlayer",this);var r=setTimeout((function(){clearTimeout(r),e.setData({compReady:!0},(function(){e.compAttached()}))}),500)},detached:function(){this.data._isDetached=!0,this.data._messageTimer&&clearTimeout(this.data._messageTimer),this.sendLiveStatus()}},pageLifetimes:{show:function(){this.__hideBack&&(this.__hideBack=!1,this.getRoomMessage())},hide:function(){this.__hideBack=!0,this.data._messageTimer&&clearTimeout(this.data._messageTimer)}},methods:{compAttached:function(){var e=this;this.getLawNumber(),this.getRoomGoods(),this.getFloatLink(),this.joinLiveRoom(),this.getLiveRoomCounts(),this.getLiveRelationInfo(),this.getLiveMutedStatus().then((function(t){e.setData({userMuted:t})}));var t=this.data.itemdata,r=o.default.getUser();this.sendLiveStatus(),getApp().AH_STAT.Event.stat("evt","click","streaming_video_start_click",{anchor:t.memberInfo.authorId,userid:r?r.userid:0,sessionid:t.liveSessionId,roomber:t.roomId,objectid:1,orientation:t.roomShowType-1,sourceid:this.$page.data.sourceid})},fullScreenClick:function(){this.data.isFullScreen?(this.setData({isFullScreen:!1}),this.livePlayer.exitFullScreen()):(this.setData({isFullScreen:!0}),this.livePlayer.requestFullScreen({direction:90})),this.sendLiveStatus()},stateChangeClick:function(e){},fullScreenChangeClick:function(e){},netStatusClick:function(e){},keyboardClick:function(e){this.triggerEvent("call",e.detail);var t=0;e.detail&&(t=e.detail+40),this.setData({interactionTranslateY:-1*t})},bindScrollClick:function(){this.__scrollReturn?this.__scrollReturn=!1:this.data.liveMessageScrollAutoDisable=!1},bindScrollToLowerClick:function(){this.handleScrollLower(0)},sendLiveStatus:function(){var e=this.data,t=e.itemdata,r=e.isFullScreen,a=0;0===t.roomStatus?a=2:2===t.roomStatus&&(a=1);var n={typeid:a,model:1,pv:"view/home/live/show",roomber:t.roomId,sessionid:t.liveSessionId,orientation:r?0:t.roomShowType-1,sourceid:this.$page.data.sourceid};t.liveSectorId&&(n.classid=t.liveSectorId),getApp().AH_STAT.Event.stat("evt","click","streaming_video_play_time_status",n)},toUserCenterClick:(0,i.default)((function(e){var t=o.default.getUser();if(!t||t&&!t.userid)o.default.appLogin({statArgv:{source:0}});else{var r=e.currentTarget.dataset.item;wx.navigateTo({url:"/tool-package/pages/editor/index?memberid=".concat(r.id)})}}),300),sendMessageClick:(0,i.default)(a(r().mark((function e(){var t,a,n,i,s,u;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=this.data.itemdata,a=t.roomId,n=t.roomStatus,i=t.liveAlbumId,s=t.memberInfo.authorId,u=o.default.getUser(),getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_comment_click",{userid:u?u.userid:0,roomId:a,roomStatus:n,authorId:s,liveAlbumId:i,sourceid:this.$page.data.sourceid}),u&&(!u||u.userid)){e.next=6;break}return o.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:return e.next=8,this.getLiveMutedStatus();case 8:if(!e.sent){e.next=12;break}return wx.showToast({icon:"none",title:"您已被禁言，暂不能发表弹幕"}),e.abrupt("return");case 12:this.selectComponent("#commentBox").showClick();case 14:case"end":return e.stop()}}),e,this)}))),300),callMessageClick:(0,i.default)((function(){var e=o.default.getUser();!e||e&&!e.userid?o.default.appLogin({statArgv:{source:0}}):this.data.relationStatus?this.selectComponent("#liveRelation").showClick():this.selectComponent("#liveGifts").showClick()}),300),goodsClick:(0,i.default)((function(){var e=getCurrentPages(),t=e[e.length-1].selectComponent("#liveGoods"),r=this.data.itemdata,a=r.roomId,n=r.liveSectorId,i=r.memberInfo.authorId;t.getGoodsShow({liveId:a,anchorId:i,liveSectorId:n}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_streaming_shopwindow_entrance_click",{roomber:a,anchorid:i,business:n})}),300),scrollOpenClick:function(){this.handleScrollLower(1)},handleScrollLower:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;this.data.liveMessageScrollAutoDisable=!0,e&&this.scrollToLastView(),this.setData({liveNewMessageLength:0})},joinLiveRoom:function(){var e=this;return a(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:(a=o.default.getUser())&&a.userid&&setTimeout((function(){e.liveSendMessageClick({detail:{objectName:"AHLS:DEEDMSG",type:19}})}),200),e.data._messageTimer=setTimeout((function(){e.getRoomMessage()}),100);case 3:case"end":return t.stop()}}),t)})))()},likeSendMessageClick:function(e){var r=this,a=e.detail,n=this.data.userLikeCount;this.data._likeTimes+=1;var i=n+1,o=s.default.handelViewCount(i,1);this.setData({userLikeCount:parseInt(i),userLikeCountFormat:o}),this.__likeTimer&&clearTimeout(this.__likeTimer),this.__likeTimer=setTimeout((function(){r.liveSendMessageClick({detail:t(t({},a),{},{count:r.data._likeTimes})}),r.data._likeTimes=0,clearTimeout(r.__likeTimer)}),1e3)},liveSendMessageClick:(d=a(r().mark((function e(a){var n,i,s,u,c,l,d,f,m;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.detail,(i=o.default.getUser())&&(!i||i.userid)){e.next=7;break}if(!n.type||18!==n.type){e.next=5;break}return e.abrupt("return");case 5:return o.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 7:if(this.data.itemdata&&this.data.itemdata.roomId){e.next=9;break}return e.abrupt("return");case 9:if(s=this.data.itemdata,u=s.roomId,c=s.roomStatus,l=s.liveAlbumId,d=s.memberInfo.authorId,f={user:{id:i.userid,name:i.nickname,portrait:i.headimage},extra:{live_id:u,status:c,identifier:"auto_mini",deviceId:getApp().globalData.openid}},n.type&&18===n.type&&(f.type=18,f.message="like",f.likeCount=n.count,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_zan_click",{userid:i.userid,roomId:u,roomStatus:c,authorId:d,liveAlbumId:l,sourceid:this.$page.data.sourceid})),"RC:TxtMsg"!==n.objectName&&"AHLS:DEEDMSG"!==n.objectName){e.next=17;break}return e.next=15,this.getInteractionInfo();case 15:(m=e.sent)&&(this.data.userInteractions=m,f.extra.interactionInfo=m.join(","));case 17:n.type&&19===n.type&&(f.type=19),"AHLS:DEEDMSG"===n.objectName&&m&&m.includes("follow")&&(f.type=56),"AHLS:DEEDMSG"!==n.objectName||19!==f.type&&56!==f.type||(f.message="join"),n.content&&(f.content=n.content,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_message_click",{userid:i.userid,roomId:u,roomStatus:c,authorId:d,liveAlbumId:l,sourceid:this.$page.data.sourceid})),n.explainIdData&&(f=t(t({},f),n.explainIdData)),n.freeGiftData&&(f=t(t(t({},f),n.freeGiftData),{},{senduserid:i.userid,sendusername:i.nickname,sendusericon:i.headimage})),this.postMessage({conversationType:"chatroom",targetId:u,objectName:n.objectName,fromUserId:i&&i.userid?i.userid:0,pcpopclub:i&&i.session?i.session:"",content:JSON.stringify(f)});case 24:case"end":return e.stop()}}),e,this)}))),function(e){return d.apply(this,arguments)}),getInteractionInfo:function(){var e=this;return a(r().mark((function t(){var a,i,s,u,c,l,d,f,m,p,h,g;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=e.data.itemdata.roomId,i=o.default.getUser(),t.next=5,n.default.getLiveInteractionInfo({data:{liveId:a,userId:i?i.userid:""}});case 5:if(0===(s=t.sent).returncode&&s.result){t.next=8;break}throw s.message;case 8:if(u=s.result,c=u.barrageRank,l=u.hasFollow,d=u.hasLike,f=u.hasShare,m=u.sendGift,p=["follow","share","sendGift","like"],h=[l,f,m,d],g=[],c>0&&g.push("barrageRank".concat(c)),h.map((function(e,t){e&&g.push(p[t])})),0!==g.length){t.next=16;break}throw"没有行为标签";case 16:return g.length>1&&(g.some((function(e){return e.includes("barrageRank")}))?g.length=2:g.length=1),t.abrupt("return",g);case 21:return t.prev=21,t.t0=t.catch(0),t.abrupt("return",null);case 24:case"end":return t.stop()}}),t,null,[[0,21]])})))()},postMessage:function(t){var i=this;return a(r().mark((function a(){var s,o,u,c,l,d,f;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=i.data,o=s.liveMessageList,u=s.userInteractions,r.prev=1,r.next=4,n.default.postLiveBarrage({data:t});case 4:if(!(2050009===(c=r.sent).returncode||c.returncode>5e7)){r.next=9;break}return l=m([t]),i.setData({liveMessageList:[].concat(e(o),e(l))},(function(){i.scrollToLastView()})),r.abrupt("return");case 9:if(!c.returncode&&c.result){r.next=11;break}throw c;case 11:if("AHLS:LikeMsg"!==(d=c.result).objectName){r.next=14;break}return r.abrupt("return");case 14:f=m([d]),u&&(f[0].interactionInfo=u),["AHLS:EXPLAINMSG","AHLS:GiftMsg"].includes(d.objectName)&&i.handleShowGifts(f),i.setData({liveMessageList:[].concat(e(o),e(f))},(function(){i.scrollToLastView()})),r.next=27;break;case 21:if(r.prev=21,r.t0=r.catch(1),!t.content||19!==JSON.parse(t.content).type){r.next=25;break}return r.abrupt("return");case 25:console.error(r.t0),r.t0&&r.t0.returncode&&r.t0.message&&wx.showToast({icon:"none",title:r.t0.message});case 27:case"end":return r.stop()}}),a,null,[[1,21]])})))()},handleShowGifts:function(e){var t=this,r=this.data.showGiftNum,a={};e.map((function(e){t.data.showGiftNum++,r%2==0?a.userExplainItems=[e]:a.userExplainItems2=[e],t.setData(a)}))},getLawNumber:function(){var e=this;return a(r().mark((function t(){var a,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.danmuSwitch){t.next=2;break}return t.abrupt("return");case 2:return a=e.data.itemdata.roomId,t.prev=3,t.next=6,n.default.getLawNumber({data:{liveId:a}});case 6:if(!(i=t.sent).returncode){t.next=9;break}throw i;case 9:e.setData({lawNumber:i.result}),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(3);case 14:case"end":return t.stop()}}),t,null,[[3,12]])})))()},getRoomGoods:function(){var t=this;return a(r().mark((function a(){var i,o,u,c,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=t.data.itemdata.roomId,r.prev=1,r.next=4,n.default.getLiveGoods({data:{liveId:i,pageSize:99}});case 4:if(!(o=r.sent).returncode&&o.result&&o.result.list){r.next=7;break}throw o;case 7:u=o.result.list.filter((function(e){return e.seriesId||h(e.btnLink)>-1})).map((function(e){return 1===e.isSeriesGood&&(e.reducePriceFormat=e.reducePrice,e.reducePrice>=1e4&&(e.reducePriceFormat="".concat(s.default.handelViewCount(e.reducePrice)))),e.price&&"0"!==e.price&&(e.priceFormat="".concat(s.default.handelViewCount(1*e.price,2))),e})),c=u.filter((function(e){return e.inExplain})),l=u.filter((function(e){return!e.inExplain})),t.setData({goodsList:[].concat(e(c),e(l))}),r.next=16;break;case 13:r.prev=13,r.t0=r.catch(1),console.error(r.t0);case 16:case"end":return r.stop()}}),a,null,[[1,13]])})))()},getFloatLink:function(){var e=this;return a(r().mark((function t(){var a,i,s,o,u,c;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.itemdata,i=a.roomId,s=a.memberInfo,o=a.liveSectorId,t.prev=1,u={data:{liveId:i,anchorid:s.authorId,linkPlatform:2,app:1}},t.next=5,n.default.getLiveOuterLink(u);case 5:if(0===(c=t.sent).returncode&&c.result){t.next=8;break}throw c;case 8:getApp().AH_STAT.Event.stat("evt","show","auto_mini_live_streaming_floawindow_show",{roomber:i,anchorid:s.authorId,business:o}),e.setData({floatLinkObj:c.result}),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(1);case 14:case"end":return t.stop()}}),t,null,[[1,12]])})))()},clickLiveFolt:function(){var e=this;return a(r().mark((function t(){var a,n,i,o,u,c,l,d,f,m,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,n=a.floatLinkObj,i=n.linkurl,o=n.linkType,u=a.itemdata,c=u.roomId,l=u.liveSectorId,d=u.memberInfo,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_streaming_floawindow_click",{roomber:c,anchorid:d.authorId,business:l}),i){t.next=4;break}return t.abrupt("return");case 4:if(2!==parseInt(o)){t.next=7;break}return e.openLiveInquiry(),t.abrupt("return");case 7:if(f=i,1===h(i)&&(f=i.replace(/linkid=([^&]*)/,"linkid=".concat("4|127|1837|0|205841|305073","&keyid=44"))),t.prev=9,!wx.canIUse("getEnterOptionsSync")){t.next=16;break}if(m=[1154,1177,1195,1208],p=wx.getEnterOptionsSync(),!(m.indexOf(parseInt(p.scene))>=0)){t.next=16;break}return wx.reLaunch({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(f))}),t.abrupt("return",!1);case 16:t.next=21;break;case 18:t.prev=18,t.t0=t.catch(9),console.error(t.t0);case 21:s.default.sweetJumpToNext({jumptype:1,jumpto:f});case 22:case"end":return t.stop()}}),t,null,[[9,18]])})))()},openLiveInquiry:function(){getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{brandid:this.$page.data.brandid,seriesid:this.$page.data.seriesId,sourceid:this.$page.data.sourceid,linkid:"4|127|1837|0|205841|305073",windowType:-2}),getApp().inquiry({brandid:this.$page.data.brandid,seriesid:this.$page.data.seriesId,linkid:"4|127|1837|0|205841|305073"})},getLiveRoomCounts:function(){var e=this;return a(r().mark((function t(){var a,i,o,u,c,l;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.itemdata&&e.data.itemdata.roomId){t.next=2;break}return t.abrupt("return");case 2:return a=e.data,i=a.itemdata,o=i.roomId,u=i.memberInfo.extendObj,c=a.liveCount,t.prev=3,t.next=6,n.default.getLiveRoomNumberOfPeople({data:{liveId:o,count:c||u.livelookcount}});case 6:if(!(l=t.sent).returncode){t.next=9;break}throw l;case 9:e.setData({liveCount:l.result}),e.triggerEvent("extend",{countStr:"".concat(s.default.handelViewCount(l.result,1),"人次"),count:l.result}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(3),console.error(t.t0);case 16:case"end":return t.stop()}}),t,null,[[3,13]])})))()},getLiveMutedStatus:function(){var e=this;return a(r().mark((function t(){var a,i,s,u;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((a=o.default.getUser())&&(!a||a.userid)){t.next=3;break}return t.abrupt("return");case 3:return i=e.data.itemdata.roomId,s=!0,t.prev=5,t.next=8,n.default.getLiveMessageStatus({data:{targetId:i,userId:a.userid}});case 8:if(!(u=t.sent).returncode){t.next=11;break}throw u;case 11:s=["all","targetId"].includes(u.result),e.setData({userMuted:s}),t.next=17;break;case 15:t.prev=15,t.t0=t.catch(5);case 17:return t.abrupt("return",s);case 18:case"end":return t.stop()}}),t,null,[[5,15]])})))()},getLiveRelationInfo:function(){var e=this;return a(r().mark((function t(){var a,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.itemdata.roomId,t.prev=1,t.next=4,n.default.getLiveRelation({data:{liveId:a,giftType:1}});case 4:if(!((i=t.sent).returncode||!i.result||i.result<0)){t.next=7;break}throw i;case 7:e.setData({relationStatus:!0}),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(1);case 12:case"end":return t.stop()}}),t,null,[[1,10]])})))()},getRoomMessage:function(){var t=this;return a(r().mark((function a(){var i,u,c,l,d,h,v,b,k,I,w,S,x,L,_,T,M,A,C,y,D,N,E,j,G,R,H,q;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!t.data.danmuSwitch){r.next=2;break}return r.abrupt("return");case 2:if(!t.data._isDetached){r.next=4;break}return r.abrupt("return");case 4:if(t.data._messageTimer&&clearTimeout(t.data._messageTimer),!t.__hideBack){r.next=7;break}return r.abrupt("return");case 7:if(t.data.itemdata&&t.data.itemdata.roomId){r.next=9;break}return r.abrupt("return");case 9:if(i=t.data,u=i.itemdata,c=u.roomId,l=u.roomStatus,d=i.oldestMessageId,h=i.liveMessageScrollAutoDisable,v=i.liveNewMessageLength,b=i.liveMessageList,k=i.userLikeCount,I=i.delMessage,[1,3].includes(l)){r.next=12;break}return r.abrupt("return");case 12:return w="",S=1e3,x=0,L="",_=[],T=[],M=[],A=o.default.getUser(),r.prev=20,r.next=23,n.default.getLiveBarrage({data:{targetId:c,oldestMessageId:d,conversationType:"chatroom",pcpopclub:A&&A.session?A.session:""}});case 23:if(!(C=r.sent).returncode){r.next=26;break}throw C;case 26:if(y=C.result.messageList,w=C.result.oldestMessageId,S=C.result.interval,y.length){r.next=31;break}throw C;case 31:D=b.map((function(e){return e.messageId})),N=m(y),M=N.filter((function(e){return"AHLS:LikeMsg"===e.objectName&&(x=e.contentInfo.likeCount),["AHLS:EXPLAINMSG","AHLS:GiftMsg"].includes(e.objectName)&&(b.map((function(e){return e.messageId})).includes(e.messageId)||T.push(e)),f.includes(parseInt(e.contentInfo.type))&&_.push(e),!!(e.contentInfo.content||e.contentInfo.desc||e.contentInfo.explainName||e.contentInfo.giftname)})).filter((function(e){return!D.includes(e.messageId)})),L=p(_),r.next=40;break;case 37:r.prev=37,r.t0=r.catch(20),r.t0&&r.t0.returncode&&2050009===r.t0.returncode&&t.triggerEvent("refresh");case 40:return r.prev=40,T&&T.length>0&&t.handleShowGifts(T),t.setData({oldestMessageId:w||"0:0:0",userJoinItems:_,userJoinMessage:L}),L&&t.getLiveRoomCounts(),x&&(!k||x>k)&&(E=s.default.handelViewCount(x,1),t.setData({userLikeCount:parseInt(x),userLikeCountFormat:E})),r.next=47,g(c);case 47:return j=r.sent,G=JSON.stringify(j)!==JSON.stringify(I),M.length||b.length&&G?(j&&j.length>0&&(t.data.delMessage=j),t.__scrollReturn=!0,R=[].concat(e(b),e(M)),_.length>0&&(R=R.filter((function(e){return"AHLS:DEEDMSG"!==e.objectName||"AHLS:DEEDMSG"===e.objectName&&e.contentInfo.user.id==A&&A.userid}))).push(_[0]),H=M.filter((function(e){return!f.includes(e.contentInfo.type)})),R=t.handleFilterMessage(R),t.data.liveMessageList=R,t.setData({liveMessageList:R,liveNewMessageLength:h?0:v+H.length},(function(){t.scrollToLastView(800)}))):t.setData({liveNewMessageLength:h?0:v}),q=getCurrentPages(),"tool-package/pages/live-room/index"===q[q.length-1].route?t.data._messageTimer=setTimeout((function(){t.getRoomMessage()}),S):t.data._messageTimer&&clearTimeout(t.data._messageTimer),r.finish(40);case 54:case"end":return r.stop()}}),a,null,[[20,37,40,54]])})))()},scrollToLastView:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,r=this.data,a=r.scrollToView,n=r.liveMessageList,i=r.liveMessageScrollAutoDisable;if(n.length&&this.triggerEvent("update"),i&&(!t||n.length)){var s=n[n.length-1].messageId,o=s;if(!t||o!==a)return t?void setTimeout((function(){e.setData({scrollToView:o,scrollY:!0})}),t):(this.setData({scrollToView:o,scrollY:!1}),void setTimeout((function(){e.setData({scrollY:!0})}),100))}},handleFilterMessage:function(e){var t=this.data.delMessage,r=o.default.getUser();return e.filter((function(e){var a=e.contentInfo.extra,n=t.every((function(e){return e!=a.messageId})),i=(r&&r.userid)==e.contentInfo.user.id;return n||i}))}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel-living/index.js'});require("tool-package/pages/live-room/components/channel-living/index.js");$gwx10_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_62 || [];
function gz$gwx10_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'yugao-box'])
Z([[7],[3,'followLoad']])
Z([[7],[3,'subscribeBoxShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_62=true;
var x=['./tool-package/pages/live-room/components/channel-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_62_1()
var b7R=_n('view')
_rz(z,b7R,'class',0,e,s,gg)
var o8R=_v()
_(b7R,o8R)
if(_oz(z,1,e,s,gg)){o8R.wxVkey=1
}
var x9R=_v()
_(b7R,x9R)
if(_oz(z,2,e,s,gg)){x9R.wxVkey=1
}
o8R.wxXCkey=1
x9R.wxXCkey=1
_(r,b7R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel-notice/index.wxml'] = [$gwx10_XC_62, './tool-package/pages/live-room/components/channel-notice/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel-notice/index.wxml'] = $gwx10_XC_62( './tool-package/pages/live-room/components/channel-notice/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel-notice/index.js";define("tool-package/pages/live-room/components/channel-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../service/getWxOpenId.js")),a=s(require("../../../../../service/subscribe.js")),n=s(require("../../../../../utils/debounce.js")),o=s(require("../../../../../utils/dayjs.js")),c=s(require("../../../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}function u(e){return e>9?e:"0".concat(e)}Component({properties:{itemdata:{type:[null,Object]},followLoad:{type:Boolean,value:!1},followed:{type:Boolean,value:!1}},data:{defaultHeadImg:"",subscribeBoxShow:!1,subscribeId:0,countDownFormat:""},lifetimes:{attached:function(){var e=this.data.itemdata,t=getCurrentPages();this.$page=t[t.length-1],this.getSubscribeStatus();var r=(0,o.default)().valueOf(),a=e.startTimeStamp-r;this.countDownFunc(a)}},methods:{followClick:function(){this.triggerEvent("click")},subscribeClick:(0,n.default)((function(){var n=this,o=this.data.itemdata,s=o.roomId,u=o.roomStatus,i=o.liveAlbumId,d=o.memberInfo.authorId,l=c.default.getUser();getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_report_re_click",{userid:l?l.userid:0,roomId:s,roomStatus:u,authorId:d,liveAlbumId:i,sourceid:this.$page.data.sourceid});a.default.subscribeClick("b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",t(e().mark((function t(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.default)();case 2:o=e.sent,a.default.action(35,s,-1,o).then((function(e){n.setData({subscribeId:e})}));case 4:case"end":return e.stop()}}),t)}))),!1,!1,"/tool-package/pages/live-room/index?objectid=".concat(s,"&sourceid=").concat(this.$page.data.sourceid))}),300),unSubscribeClick:(0,n.default)(t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=this.data.subscribeId,a.default.cancle(r),this.setData({subscribeId:0});case 3:case"end":return e.stop()}}),t,this)}))),300),headError:function(){this.setData({defaultHeadImg:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},countDownFunc:function(e){var t=this;if(e<1e3)return this.setData({countDownFormat:"0秒"}),void this.triggerEvent("refresh");var r=function(e){var t=Math.floor(e/1e3/60/60/24);if(e<=0||t>30)return"已结束";var r=Math.floor(e/1e3/60/60%24),a=Math.floor(e/1e3/60%60),n=Math.floor(e/1e3%60);if(0===t&&0===r&&0===a)return"".concat(u(n),"秒");if(0===t&&0===r)return"".concat(u(a),"分").concat(u(n),"秒");if(0===t)return"".concat(u(r),"时").concat(u(a),"分").concat(u(n),"秒");return"".concat(t,"天 ").concat(u(r),"时").concat(u(a),"分").concat(u(n),"秒")}(e);this.setData({countDownFormat:r},(function(){t.__countTimers=setTimeout((function(){t.countDownFunc(e-1e3)}),1e3)}))},getSubscribeStatus:function(){var n=this;return t(e().mark((function t(){var o,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=n.data.itemdata.roomId,c=0,e.next=4,(0,r.default)();case 4:return s=e.sent,e.prev=5,e.next=8,a.default.status(35,o,-1,s);case 8:c=e.sent,e.next=14;break;case 11:e.prev=11,e.t0=e.catch(5),console.error(e.t0);case 14:n.setData({subscribeBoxShow:!0,subscribeId:c});case 15:case"end":return e.stop()}}),t,null,[[5,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel-notice/index.js'});require("tool-package/pages/live-room/components/channel-notice/index.js");$gwx10_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_63 || [];
function gz$gwx10_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'itemdata']],[3,'videoHlsUrl']])
Z([3,'live__interaction'])
Z([[7],[3,'lawNumber']])
Z([[6],[[7],[3,'itemdata']],[3,'roomStatus']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_63=true;
var x=['./tool-package/pages/live-room/components/channel-replay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_63_1()
var fAS=_v()
_(r,fAS)
if(_oz(z,0,e,s,gg)){fAS.wxVkey=1
var cBS=_n('view')
_rz(z,cBS,'class',1,e,s,gg)
var hCS=_v()
_(cBS,hCS)
if(_oz(z,2,e,s,gg)){hCS.wxVkey=1
}
var cES=_n('live-operation')
_rz(z,cES,'roomStatus',3,e,s,gg)
_(cBS,cES)
var oDS=_v()
_(cBS,oDS)
if(_oz(z,4,e,s,gg)){oDS.wxVkey=1
}
hCS.wxXCkey=1
oDS.wxXCkey=1
_(fAS,cBS)
}
else{fAS.wxVkey=2
var oFS=_n('app-navbar')
_(fAS,oFS)
}
fAS.wxXCkey=1
fAS.wxXCkey=3
fAS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel-replay/index.wxml'] = [$gwx10_XC_63, './tool-package/pages/live-room/components/channel-replay/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel-replay/index.wxml'] = $gwx10_XC_63( './tool-package/pages/live-room/components/channel-replay/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel-replay/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel-replay/index.js";define("tool-package/pages/live-room/components/channel-replay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../requests/request.js")),a=s(require("../../../../../service/user.js")),i=s(require("../../../../../utils/util.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({options:{pureDataPattern:/^_/},properties:{itemdata:{type:[null,Object]}},data:{_playTime:0,isFullScreen:!1,lawNumber:""},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1],this.getLawNumber(),this.getLiveRoomCounts(),this.videoPlayer=wx.createVideoContext("videoPlayer",this);var t=this.data.itemdata,r=a.default.getUser();this.sendLiveStatus(),getApp().AH_STAT.Event.stat("evt","click","over_sowing_start_click",{typeid:1,userid:r?r.userid:0,sessionid:t.liveSessionId,roomber:t.roomId,anchor:t.memberInfo.authorId,orientation:t.roomShowType-1,sourceid:this.$page.data.sourceid})},detached:function(){this.sendLiveStatus()}},methods:{fullScreenClick:function(){this.data.isFullScreen?(this.setData({isFullScreen:!1}),this.videoPlayer.exitFullScreen()):(this.setData({isFullScreen:!0}),this.videoPlayer.requestFullScreen({direction:90})),this.sendLiveStatus()},bindPlayClick:function(){this.data._playTime=(new Date).getTime(),this.sendLiveStatus()},bindPauseClick:function(){this.sendLiveStatus()},sendLiveStatus:function(){var e=this.data,t=e._playTime,r=e.itemdata,a=e.isFullScreen,i=0;0===r.roomStatus?i=2:2===r.roomStatus&&(i=1);var s={typeid:i,model:1,pv:"view/home/replay/show",roomber:r.roomId,sessionid:r.liveSessionId,orientation:a?0:r.roomShowType-1,sourceid:this.$page.data.sourceid};if(r.livesectorid&&(s.classid=r.livesectorid),t){var n=(new Date).getTime();s.times=n-t}getApp().AH_STAT.Event.stat("evt","click","streaming_video_play_time_status",s)},getLawNumber:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data.itemdata.roomId,e.prev=1,e.next=4,r.default.getLawNumber({data:{liveId:i}});case 4:if(!(s=e.sent).returncode){e.next=7;break}throw s;case 7:a.setData({lawNumber:s.result}),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(1);case 12:case"end":return e.stop()}}),t,null,[[1,10]])})))()},getLiveRoomCounts:function(){var a=this;return t(e().mark((function t(){var s,n,o,u,d,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data.itemdata&&a.data.itemdata.roomId){e.next=2;break}return e.abrupt("return");case 2:return s=a.data,n=s.itemdata,o=n.roomId,u=n.memberInfo.extendObj,d=s.liveCount,e.prev=3,e.next=6,r.default.getLiveRoomNumberOfPeople({data:{liveId:o,count:d||u.livelookcount}});case 6:if(!(c=e.sent).returncode){e.next=9;break}throw c;case 9:a.setData({liveCount:c.result}),a.triggerEvent("extend",{countStr:"".concat(i.default.handelViewCount(c.result,1),"人次"),count:c.result}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(3),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[3,13]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel-replay/index.js'});require("tool-package/pages/live-room/components/channel-replay/index.js");$gwx10_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_64 || [];
function gz$gwx10_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'blockShow']],[[7],[3,'itemdata']]],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']]],[[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']]],[[6],[[7],[3,'itemdata']],[3,'memberInfo']]])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'nickname']])
Z([3,'20'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'itemdata']],[3,'liveClapCount']])
Z([[6],[[7],[3,'itemdata']],[3,'roomStatus']])
Z([[6],[[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'extendObj']],[3,'livelookcount']])
Z([[7],[3,'itemdata']])
Z([[7],[3,'blockShow']])
Z([3,'live__playerbox'])
Z([a,[3,'padding-top: '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]]],[[7],[3,'navigationBarHeight']],[1,0]],[3,'px;']])
Z([[7],[3,'keyboardStatusShow']])
Z([[2,'!'],[[6],[[7],[3,'itemdata']],[3,'roomStatus']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'blockShow']],[[2,'>'],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,0]]],[[2,'||'],[[6],[[7],[3,'itemdata']],[3,'liveFlvUrl']],[[6],[[7],[3,'itemdata']],[3,'videoHlsUrl']]]])
Z([3,'toAuthorClick'])
Z([3,'live__userInfo'])
Z([[2,'!'],[[7],[3,'followed']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,0]],[[2,'||'],[[6],[[7],[3,'itemdata']],[3,'liveFlvUrl']],[[6],[[7],[3,'itemdata']],[3,'videoHlsUrl']]]])
Z([[2,'>'],[[6],[[7],[3,'interactionList']],[3,'length']],[1,2]])
Z([3,'userRankClick'])
Z([3,'live__top__interact__rank'])
Z([[7],[3,'interactionList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'live__playerwrap'])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,0]])
Z([3,'followClick'])
Z([3,'refreshClick'])
Z([[7],[3,'followLoad']])
Z([[7],[3,'followed']])
Z(z[7])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,3]]])
Z([3,'keyboardClick'])
Z([3,'extendClick'])
Z(z[27])
Z([3,'updateRankClick'])
Z(z[8])
Z(z[21])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomStatus']],[1,2]])
Z(z[33])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_64=true;
var x=['./tool-package/pages/live-room/components/channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_64_1()
var aHS=_v()
_(r,aHS)
if(_oz(z,0,e,s,gg)){aHS.wxVkey=1
var eJS=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'likeCount',3,'liveType',4,'liveViewCount',5],[],e,s,gg)
_(aHS,eJS)
}
var tIS=_v()
_(r,tIS)
if(_oz(z,7,e,s,gg)){tIS.wxVkey=1
var bKS=_v()
_(tIS,bKS)
if(_oz(z,8,e,s,gg)){bKS.wxVkey=1
var oLS=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var xMS=_v()
_(oLS,xMS)
if(_oz(z,11,e,s,gg)){xMS.wxVkey=1
var fOS=_n('app-navbar')
_rz(z,fOS,'setSpace',12,e,s,gg)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,13,e,s,gg)){cPS.wxVkey=1
var hQS=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var oRS=_v()
_(hQS,oRS)
if(_oz(z,16,e,s,gg)){oRS.wxVkey=1
}
oRS.wxXCkey=1
_(cPS,hQS)
}
cPS.wxXCkey=1
_(xMS,fOS)
}
var oNS=_v()
_(oLS,oNS)
if(_oz(z,17,e,s,gg)){oNS.wxVkey=1
var cSS=_v()
_(oNS,cSS)
if(_oz(z,18,e,s,gg)){cSS.wxVkey=1
var oTS=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var lUS=_v()
_(oTS,lUS)
var aVS=function(eXS,tWS,bYS,gg){
var x1S=_v()
_(bYS,x1S)
if(_oz(z,23,eXS,tWS,gg)){x1S.wxVkey=1
}
x1S.wxXCkey=1
return bYS
}
lUS.wxXCkey=2
_2z(z,21,aVS,e,s,gg,lUS,'item','index','index')
_(cSS,oTS)
}
cSS.wxXCkey=1
}
var o2S=_n('view')
_rz(z,o2S,'class',24,e,s,gg)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,25,e,s,gg)){f3S.wxVkey=1
var o6S=_mz(z,'channel-notice',['bind:click',26,'bind:refresh',1,'followLoad',2,'followed',3,'itemdata',4],[],e,s,gg)
_(f3S,o6S)
}
var c4S=_v()
_(o2S,c4S)
if(_oz(z,31,e,s,gg)){c4S.wxVkey=1
var c7S=_mz(z,'channel-living',['bind:call',32,'bind:extend',1,'bind:refresh',2,'bind:update',3,'blockShow',4,'interactionList',5,'itemdata',6],[],e,s,gg)
_(c4S,c7S)
}
var h5S=_v()
_(o2S,h5S)
if(_oz(z,39,e,s,gg)){h5S.wxVkey=1
var o8S=_mz(z,'channel-replay',['bind:extend',40,'itemdata',1],[],e,s,gg)
_(h5S,o8S)
}
f3S.wxXCkey=1
f3S.wxXCkey=3
c4S.wxXCkey=1
c4S.wxXCkey=3
h5S.wxXCkey=1
h5S.wxXCkey=3
_(oLS,o2S)
xMS.wxXCkey=1
xMS.wxXCkey=3
oNS.wxXCkey=1
_(bKS,oLS)
}
bKS.wxXCkey=1
bKS.wxXCkey=3
}
else{tIS.wxVkey=2
var l9S=_n('app-navbar')
_(tIS,l9S)
}
aHS.wxXCkey=1
aHS.wxXCkey=3
tIS.wxXCkey=1
tIS.wxXCkey=3
tIS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel/index.wxml'] = [$gwx10_XC_64, './tool-package/pages/live-room/components/channel/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel/index.wxml'] = $gwx10_XC_64( './tool-package/pages/live-room/components/channel/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel/index.js";define("tool-package/pages/live-room/components/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../../../../requests/request.js")),r=n(require("../../../../../utils/debounce.js")),i=n(require("../../../../../service/user.js"));function n(t){return t&&t.__esModule?t:{default:t}}var s=require("../common-behavior.js");Component({behaviors:[s],properties:{index:Number,current:{type:Number,value:-1,observer:function(t,e){(t||e>=0)&&this.blockInit()}},itemdata:{type:[null,Object]}},data:{navigationBarHeight:0,keyboardStatusShow:!0,blockName:"channel",blockShow:!1,defaultHeadImg:"",extendStr:"",interactionList:[]},lifetimes:{attached:function(){var t=getCurrentPages();this.$page=t[t.length-1],this.setData({navigationBarHeight:getApp().globalData.navigationBarHeight}),this.blockInit()},detached:function(){this.__updateTimer&&clearTimeout(this.__updateTimer),this.__statusTimer&&clearTimeout(this.__statusTimer)}},pageLifetimes:{show:function(){this.__backFollowStatus&&(this.getFolloeStatus(),this.__backFollowStatus=!1),this.data.blockShow&&this.__hideBack&&(this.__hideBack=!1,this.getLiveRoomStatus())},hide:function(){this.data.blockShow&&(this.__hideBack=!0,this.__statusTimer&&clearTimeout(this.__statusTimer))}},methods:{blockInit:function(){var t=this,e=this.data,a=e.index,r=e.current,i=e.itemdata,n=!1;if([r-1,r,r+1].indexOf(a),r===a&&(n=!0,this.getFolloeStatus(),this.getInteractionRank()),n)return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_live_pv",{objectid:i?i.roomId:0,status:i?i.roomStatus:-1,sourceid:this.$page.data.sourceid}),void setTimeout((function(){t.setData({blockShow:n}),t.getLiveRoomStatus()}),200);this.__statusTimer&&clearTimeout(this.__statusTimer),this.setData({keyboardStatusShow:!0,blockShow:n})},keyboardClick:function(t){var e=!t.detail;this.data.keyboardStatusShow=e,this.setData({keyboardStatusShow:e})},loginSuccessClick:function(){this.getFolloeStatus()},headError:function(){this.setData({defaultHeadImg:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},refreshClick:function(){var t=this.data.index;this.triggerEvent("refresh",t)},toAuthorClick:(0,r.default)((function(){var t=this.data.itemdata.memberInfo;if(2!==t.businessFactorySubject){if(0===t.businessFactorySubject){var e=i.default.getUser();if(!e||e&&!e.userid)return void i.default.appLogin({statArgv:{source:0}});this.__backFollowStatus=!0,wx.navigateTo({url:"/tool-package/pages/editor/index?memberid=".concat(t.memberId)})}}else wx.navigateToMiniProgram({appId:"wx9f9da300a2c4531c",path:"pages/dealer/index?dealerid=".concat(t.dealerId)})}),300),userRankClick:(0,r.default)((function(){var t=getCurrentPages();t[t.length-1].selectComponent("#liveUserRangking").renderShowClick(this.data.interactionList)}),300),anchorRankClick:(0,r.default)((function(){var t=getCurrentPages();t[t.length-1].selectComponent("#liveAnchorRanking").renderShowClick()}),300),extendClick:function(t){this.setData({extendStr:t.detail.countStr,"itemdata.memberInfo.extendObj.livelookcount":t.detail.count})},updateRankClick:function(){var t=this;this.__updateTimer&&clearTimeout(this.__updateTimer),this.__updateTimer=setTimeout((function(){t.getInteractionRank()}),1e3)},getLiveRoomStatus:function(){var r=this;return e(t().mark((function e(){var i,n,s,o,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.__statusTimer&&clearTimeout(r.__statusTimer),!r.__hideBack){t.next=3;break}return t.abrupt("return");case 3:if(r.data.itemdata){t.next=5;break}return t.abrupt("return");case 5:if(i=r.data.itemdata,n=i.roomId,s=i.roomStatus,o=i.videoHlsUrl,2!==s||!o){t.next=8;break}return t.abrupt("return");case 8:return u=-1,t.prev=9,t.next=12,a.default.getLiveRoomState({data:{liveId:n}});case 12:if(!(c=t.sent).returncode){t.next=15;break}throw c;case 15:u=c.result.live_status,t.next=21;break;case 18:t.prev=18,t.t0=t.catch(9),console.error(t.t0);case 21:return t.prev=21,u>-1&&u!==s&&(r.setData({"itemdata.roomStatus":u}),r.refreshClick()),r.__statusTimer=setTimeout((function(){r.getLiveRoomStatus()}),3e3),t.finish(21);case 25:case"end":return t.stop()}}),e,null,[[9,18,21,25]])})))()},getInteractionRank:function(){var r=this;return e(t().mark((function e(){var i,n,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=r.data.itemdata){t.next=3;break}return t.abrupt("return");case 3:if(n=i.roomId,i.roomStatus){t.next=6;break}return t.abrupt("return");case 6:return t.prev=6,t.next=9,a.default.getLiveUserMessage({data:{liveid:n}});case 9:if(!(s=t.sent).returncode&&s.result){t.next=12;break}throw s;case 12:o=s.result.map((function(t){return t.avatar&&-1==t.avatar.indexOf("http://")&&-1==t.avatar.indexOf("https://")&&(t.avatar="https://www3.autoimg.cn/newsdfs/".concat(t.avatar)),t})),r.setData({interactionList:o}),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(6);case 18:case"end":return t.stop()}}),e,null,[[6,16]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel/index.js'});require("tool-package/pages/live-room/components/channel/index.js");$gwx10_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_65 || [];
function gz$gwx10_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_65=true;
var x=['./tool-package/pages/live-room/components/comment-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_65_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/comment-box/index.wxml'] = [$gwx10_XC_65, './tool-package/pages/live-room/components/comment-box/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/comment-box/index.wxml'] = $gwx10_XC_65( './tool-package/pages/live-room/components/comment-box/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/comment-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/comment-box/index.js";define("tool-package/pages/live-room/components/comment-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t;(t=require("../../../../../service/user.js"))&&t.__esModule;var e="",i="";Component({properties:{},data:{renderShow:!1,contentShow:!1,focusStatusBottom:0,contentText:""},lifetimes:{detached:function(){e&&clearTimeout(e),i&&clearTimeout(i)}},methods:{showClick:function(){var t=this;e&&clearTimeout(e),e=setTimeout((function(){clearTimeout(e),t.setData({contentText:"",renderShow:!0},(function(){var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300)},hideClick:function(t){var e=this;this.manualHideKeyboard(),this.setData({contentText:"",contentShow:!1},(function(){var t=setTimeout((function(){e.setData({renderShow:!1}),clearTimeout(t)}),200)}))},focusClick:function(t){if(i&&clearTimeout(i),t.detail&&t.detail.height){var e=t.detail.height;this.triggerEvent("call",e),this.setData({focusStatusBottom:e})}},blurClick:function(t){var e=this;i&&clearTimeout(i),i=setTimeout((function(){e.triggerEvent("call",0),e.setData({focusStatusBottom:0}),clearTimeout(i)}),1e3)},manualHideKeyboard:function(){this.triggerEvent("call",0),this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},submitClick:function(t){var e=t.detail.value.content;if(e.replace(/\s+/g,"").replace(/<\/?.+?>/g,"").replace(/[\r\n]/g,"")){var i={objectName:"RC:TxtMsg",content:e};this.triggerEvent("submit",i),this.hideClick()}else wx.showToast({icon:"none",title:"不能发送空消息"})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/comment-box/index.js'});require("tool-package/pages/live-room/components/comment-box/index.js");$gwx10_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_66 || [];
function gz$gwx10_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
Z([[7],[3,'giftList']])
Z([3,'index'])
Z([3,'itemClick'])
Z([a,[3,'gift__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'gift__item--active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'countFormat']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_66=true;
var x=['./tool-package/pages/live-room/components/live-gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_66_1()
var eBT=_v()
_(r,eBT)
if(_oz(z,0,e,s,gg)){eBT.wxVkey=1
}
var bCT=_v()
_(r,bCT)
if(_oz(z,1,e,s,gg)){bCT.wxVkey=1
var oDT=_v()
_(bCT,oDT)
var xET=function(fGT,oFT,cHT,gg){
var oJT=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],fGT,oFT,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,7,fGT,oFT,gg)){cKT.wxVkey=1
}
cKT.wxXCkey=1
_(cHT,oJT)
return cHT
}
oDT.wxXCkey=2
_2z(z,2,xET,e,s,gg,oDT,'item','index','index')
}
eBT.wxXCkey=1
bCT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-gift/index.wxml'] = [$gwx10_XC_66, './tool-package/pages/live-room/components/live-gift/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-gift/index.wxml'] = $gwx10_XC_66( './tool-package/pages/live-room/components/live-gift/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-gift/index.js";define("tool-package/pages/live-room/components/live-gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/defineProperty"),n=o(require("../../../../../requests/request.js")),a=o(require("../../../../../utils/debounce.js")),r=o(require("../../../../../utils/dayjs.js")),s=o(require("../common-animation.js"));function o(t){return t&&t.__esModule?t:{default:t}}Component({properties:{liveId:Number},data:{giftList:[],animationData:null,isClose:!1,checkIndex:-1},lifetimes:{detached:function(){this.__countDownTimer&&clearTimeout(this.__countDownTimer)}},methods:{showClick:function(){var t=this,e=this.data.giftList;e.length?this.setData({giftList:e.map((function(t){return t.isChecked=!1,t})),checkIndex:-1},(function(){t.countDownFunction(),t.setLayer(!0)})):this.getLiveGift()},closeClick:function(){this.setLayer(!1),this.__countDownTimer&&clearTimeout(this.__countDownTimer)},setLayer:function(t){var e,i=this;e=s.default.relatedShow(t),t?this.setData({isClose:t},(function(){i.setData({animationData:e})})):this.setData({animationData:e},(function(){setTimeout((function(){i.setData({isClose:t})}),220)}))},itemClick:(0,a.default)((function(t){var e=t.currentTarget.dataset.index,i=this.data.giftList,n=(0,r.default)().valueOf();i[e].expireTime>=n||this.setData({giftList:i.map((function(t,i){return t.isChecked=!1,i===e&&(t.isChecked=!0),t})),checkIndex:e})}),300),sendGift:(0,a.default)((function(t){var e=this,n=this.data,a=n.giftList,s=n.checkIndex;if(!(s<0)){var o=a[s],u=(0,r.default)().add(1,"minute").valueOf(),c="giftList[".concat(s,"].expireTime"),f="giftList[".concat(s,"].isChecked");this.setData(i(i({checkIndex:-1},c,u),f,!1),(function(){e.countDownFunction()}));var d={objectName:"AHLS:GiftMsg",freeGiftData:{giftname:o.name,giftId:o.id,gifttype:o.type,giftsrc:o.pic,giftnumber:1}};this.triggerEvent("call",d)}}),300),countDownFunction:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.__countDownTimer&&clearTimeout(this.__countDownTimer),this.__countDownTimer=setTimeout((function(){var e=t.data.giftList,i=(0,r.default)().valueOf(),n=e.map((function(t){return t.expireTime&&t.expireTime>=i?t.countFormat=(0,r.default)(t.expireTime-i).format("mm:ss"):(t.expireTime=0,t.countFormat=""),t}));t.setData({giftList:n},(function(){t.countDownFunction(1e3)}))}),e)},getLiveGift:function(){var i=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.getLiveGiftsForFree({data:{platform:16,liveId:i.data.liveId,appId:"ios",appVersion:11260}});case 3:if(!(a=t.sent).returncode){t.next=6;break}throw a;case 6:i.setData({giftList:a.result,checkIndex:-1},(function(){i.setLayer(!0)})),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),e,null,[[0,9]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-gift/index.js'});require("tool-package/pages/live-room/components/live-gift/index.js");$gwx10_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_67 || [];
function gz$gwx10_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seriesClick'])
Z([3,'series__box'])
Z([[6],[[7],[3,'itemdata']],[3,'explainReqCounts']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_67=true;
var x=['./tool-package/pages/live-room/components/live-goods/components/card-butie/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_67_1()
var lMT=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aNT=_v()
_(lMT,aNT)
if(_oz(z,2,e,s,gg)){aNT.wxVkey=1
}
aNT.wxXCkey=1
_(r,lMT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-butie/index.wxml'] = [$gwx10_XC_67, './tool-package/pages/live-room/components/live-goods/components/card-butie/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-butie/index.wxml'] = $gwx10_XC_67( './tool-package/pages/live-room/components/live-goods/components/card-butie/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-goods/components/card-butie/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-goods/components/card-butie/index.js";define("tool-package/pages/live-room/components/live-goods/components/card-butie/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemdata:{type:Object},itemindex:Number},data:{rangkingIcon:["https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/0.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/1.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/2.png"]},methods:{seriesClick:function(){var i=this.data.itemdata;console.log("seriesClick"),this.triggerEvent("series",{item:i})},explainClick:function(i){var t=this.data,e=t.itemdata,n=t.itemindex;this.triggerEvent("explain",{item:e,index:n})},inquiryClick:function(i){var t=this.data,e=t.itemdata,n=t.itemindex;console.log("inquiryClick"),this.triggerEvent("inquiry",{item:e,index:n})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-goods/components/card-butie/index.js'});require("tool-package/pages/live-room/components/live-goods/components/card-butie/index.js");$gwx10_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_68 || [];
function gz$gwx10_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seriesClick'])
Z([3,'series__box'])
Z([[6],[[7],[3,'itemdata']],[3,'explainReqCounts']])
Z([3,'series__extend'])
Z([[6],[[7],[3,'itemdata']],[3,'priceFormat']])
Z([[6],[[7],[3,'itemdata']],[3,'reducePrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_68=true;
var x=['./tool-package/pages/live-room/components/live-goods/components/card-car/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_68_1()
var ePT=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bQT=_v()
_(ePT,bQT)
if(_oz(z,2,e,s,gg)){bQT.wxVkey=1
}
var oRT=_n('view')
_rz(z,oRT,'class',3,e,s,gg)
var xST=_v()
_(oRT,xST)
if(_oz(z,4,e,s,gg)){xST.wxVkey=1
}
var oTT=_v()
_(oRT,oTT)
if(_oz(z,5,e,s,gg)){oTT.wxVkey=1
}
xST.wxXCkey=1
oTT.wxXCkey=1
_(ePT,oRT)
bQT.wxXCkey=1
_(r,ePT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-car/index.wxml'] = [$gwx10_XC_68, './tool-package/pages/live-room/components/live-goods/components/card-car/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-goods/components/card-car/index.wxml'] = $gwx10_XC_68( './tool-package/pages/live-room/components/live-goods/components/card-car/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-goods/components/card-car/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-goods/components/card-car/index.js";define("tool-package/pages/live-room/components/live-goods/components/card-car/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemdata:{type:Object},itemindex:Number},data:{},methods:{seriesClick:function(){var i=this.data.itemdata;this.triggerEvent("series",{item:i})},explainClick:function(i){var t=this.data,e=t.itemdata,a=t.itemindex;this.triggerEvent("explain",{item:e,index:a})},inquiryClick:function(i){var t=this.data,e=t.itemdata,a=t.itemindex;this.triggerEvent("inquiry",{item:e,index:a})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-goods/components/card-car/index.js'});require("tool-package/pages/live-room/components/live-goods/components/card-car/index.js");$gwx10_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_69 || [];
function gz$gwx10_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
Z([[7],[3,'goods']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'isSeriesGood']])
Z([3,'explainClick'])
Z([3,'inquiryClick'])
Z([3,'seriesClick'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_69=true;
var x=['./tool-package/pages/live-room/components/live-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_69_1()
var cVT=_v()
_(r,cVT)
if(_oz(z,0,e,s,gg)){cVT.wxVkey=1
}
var hWT=_v()
_(r,hWT)
if(_oz(z,1,e,s,gg)){hWT.wxVkey=1
var oXT=_v()
_(hWT,oXT)
var cYT=function(l1T,oZT,a2T,gg){
var e4T=_v()
_(a2T,e4T)
if(_oz(z,4,l1T,oZT,gg)){e4T.wxVkey=1
var b5T=_mz(z,'card-car',['bind:explain',5,'bind:inquiry',1,'bind:series',2,'itemdata',3,'itemindex',4],[],l1T,oZT,gg)
_(e4T,b5T)
}
else{e4T.wxVkey=2
var o6T=_mz(z,'card-butie',['bind:explain',10,'bind:inquiry',1,'bind:series',2,'itemdata',3,'itemindex',4],[],l1T,oZT,gg)
_(e4T,o6T)
}
e4T.wxXCkey=1
e4T.wxXCkey=3
e4T.wxXCkey=3
return a2T
}
oXT.wxXCkey=4
_2z(z,2,cYT,e,s,gg,oXT,'item','index','index')
}
cVT.wxXCkey=1
hWT.wxXCkey=1
hWT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-goods/index.wxml'] = [$gwx10_XC_69, './tool-package/pages/live-room/components/live-goods/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-goods/index.wxml'] = $gwx10_XC_69( './tool-package/pages/live-room/components/live-goods/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-goods/index.js";define("tool-package/pages/live-room/components/live-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../../@babel/runtime/helpers/defineProperty"),a=u(require("../../../../../utils/debounce.js")),n=u(require("../../../../../requests/request.js")),s=u(require("../../../../../service/user.js")),o=u(require("../../../../../utils/util.js")),c=(u(require("../../../../../utils/cache/cacheutil")),u(require("../common-animation.js")));function u(e){return e&&e.__esModule?e:{default:e}}var d,l="xs_iOS_9999999999_XCXZBYGWLBXJ_0000_EiVpa77m";function p(e){return["https://live-quotation.autohome.com.cn/final-price","https://quickapp-h5.autohome.com.cn/butie"].findIndex((function(t){return e.includes(t)}))}Component({options:{pureDataPattern:/^_/},properties:{},data:{_observerName:"",_goodsObj:{},isClose:!1,liveId:0,goods:[],animationData:null},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1]},detached:function(){this.__timerName&&clearTimeout(this.__timerName),this.data._observerName&&this.data._observerName.disconnect()}},methods:{close:function(){this.setLayer(!1),this.data._observerName&&this.data._observerName.disconnect()},setLayer:function(e){var t,r=this;t=c.default.relatedShow(e),e?this.setData({isClose:e},(function(){r.setData({animationData:t})})):this.setData({animationData:t},(function(){setTimeout((function(){r.setData({isClose:e})}),220)}))},explainClick:function(e){var t=this,a=s.default.getUser();if(!a||a&&!a.userid)s.default.appLogin({statArgv:{source:0}});else{var o=e.detail,c=o.index,u=o.item;if(!u.inExplain&&!u.isChecked){var d=this.data.liveId,l="goods[".concat(c,"].isChecked"),p="goods[".concat(c,"].explainReqCounts");this.setData(i(i({},l,!0),p,u.explainReqCounts+1),(function(){t.data._goodsObj[d]=r(t.data.goods)})),n.default.sendLiveExplain({data:{liveId:d,userId:a.userid,userNickName:a.nickname,uc_ticket:a.session,pcpopClub:a.session,goodId:u.id,goodName:u.seriesName}})}}},seriesClick:function(e){var t=e.detail.item;t.seriesId&&wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)})},inquiryClick:(d=t(e().mark((function t(r){var i,a,n,s,c,u,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,a=i.liveId,n=i.anchorId,s=i.liveSectorId,c=r.detail.item,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_streaming_shopwindow_list_product_click",{roomber:a,anchorid:n,productid:c.id,business:s}),parseInt(c.isSeriesGood)){e.next=20;break}if(6!==parseInt(c.type)){e.next=7;break}return getApp().inquiry({windowType:-2,brandid:this.$page.data.brandid,seriesid:this.$page.data.seriesId,linkid:"4|127|1837|0|205843|305074"}),e.abrupt("return");case 7:if(0!==(u=c.btnLink).indexOf("autohome://car/seriesmain")){e.next=11;break}return wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(c.seriesId)}),e.abrupt("return");case 11:if(1===p(c.btnLink)&&(u=c.btnLink.replace(/linkid=([^&]*)/,"linkid=".concat("4|127|1837|0|205844|305074","&keyid=44"))),!wx.canIUse("getEnterOptionsSync")){e.next=18;break}if(d=[1154,1177,1195,1208],h=wx.getEnterOptionsSync(),!(d.indexOf(parseInt(h.scene))>=0)){e.next=18;break}return wx.reLaunch({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(u))}),e.abrupt("return",!1);case 18:return o.default.sweetJumpToNext({jumptype:1,jumpto:u}),e.abrupt("return",!1);case 20:getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:l,seriesid:c.seriesId,sourceid:this.$page.data.sourceid}),getApp().inquiry({seriesid:c.seriesId,linkid:l});case 22:case"end":return e.stop()}}),t,this)}))),function(e){return d.apply(this,arguments)}),clickFinal:(0,a.default)(t(e().mark((function t(){var r,i,a,n,s,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,i=r.liveId,a=r.anchorId,n=r.liveSectorId,s="https://quickapp-h5.autohome.com.cn/butie?linkid=".concat("4|127|1837|0|205842|305074","&keyid=44"),!wx.canIUse("getEnterOptionsSync")){e.next=8;break}if(c=[1154,1177,1195,1208],u=wx.getEnterOptionsSync(),!(c.indexOf(parseInt(u.scene))>=0)){e.next=8;break}return wx.reLaunch({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(s))}),e.abrupt("return");case 8:getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_streaming_shopwindow_list_banner_click",{roomber:i,anchorid:a,business:n}),o.default.sweetJumpToNext({jumptype:1,jumpto:s});case 10:case"end":return e.stop()}}),t,this)}))),300),getGoodsShow:function(i){var a=this;return t(e().mark((function t(){var s,c,u,d,l,h,m,v,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=i.liveId,c=void 0===s?0:s,u=i.anchorId,d=void 0===u?0:u,l=i.liveSectorId,h=void 0===l?0:l,c){e.next=4;break}return console.error("请传入直播间id"),e.abrupt("return");case 4:if(getApp().AH_STAT.Event.stat("evt","show","auto_mini_live_streaming_shopwindow_entrance_show",{roomber:c,anchorid:d,business:h}),a.data.liveId=c,a.data.anchorId=d,a.data.liveSectorId=h,!(m=a.data._goodsObj)[c]){e.next=12;break}return a.setData({goods:r(m[c])},(function(){a.observerInquiryBtn(),a.setLayer(!0)})),e.abrupt("return");case 12:return e.prev=12,e.next=15,n.default.getLiveGoods({data:{liveId:c,lastId:0,pageSize:99}});case 15:if(!(v=e.sent).returncode&&v.result&&v.result.list){e.next=18;break}throw v;case 18:b=v.result.list.filter((function(e){return e.seriesId||p(e.btnLink)>-1})).map((function(e){return 1===e.isSeriesGood&&(e.reducePriceFormat=e.reducePrice,e.reducePrice>=1e4&&(e.reducePriceFormat="".concat(o.default.handelViewCount(e.reducePrice)))),e.price&&"0"!==e.price&&(e.priceFormat="".concat(o.default.handelViewCount(1*e.price,2))),e})),a.data._goodsObj[c]=r(b),a.setData({goods:r(b)},(function(){a.observerInquiryBtn(),a.setLayer(!0)})),e.next=25;break;case 23:e.prev=23,e.t0=e.catch(12);case 25:case"end":return e.stop()}}),t,null,[[12,23]])})))()},observerInquiryBtn:function(){var e=this;this.__timerName=setTimeout((function(){try{e.data._observerName=e.createIntersectionObserver({thresholds:[0],observeAll:!0}),e.data._observerName.relativeToViewport({bottom:10}).observe(".series__extend__button",(function(t){var r=t.dataset,i=r.index,a=r.item.seriesId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:l,position:i,seriesid:a,sourceid:e.$page.data.sourceid})}))}catch(e){console.error(e)}clearTimeout(e.__timerName)}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-goods/index.js'});require("tool-package/pages/live-room/components/live-goods/index.js");$gwx10_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_70 || [];
function gz$gwx10_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_70=true;
var x=['./tool-package/pages/live-room/components/live-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_70_1()
var o8T=_v()
_(r,o8T)
if(_oz(z,0,e,s,gg)){o8T.wxVkey=1
}
var f9T=_v()
_(r,f9T)
if(_oz(z,1,e,s,gg)){f9T.wxVkey=1
}
o8T.wxXCkey=1
f9T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-info/index.wxml'] = [$gwx10_XC_70, './tool-package/pages/live-room/components/live-info/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-info/index.wxml'] = $gwx10_XC_70( './tool-package/pages/live-room/components/live-info/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-info/index.js";define("tool-package/pages/live-room/components/live-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=(t=require("../common-animation.js"))&&t.__esModule?t:{default:t};Component({properties:{},data:{title:"",content:"",isClose:!1,animationData:{}},methods:{close:function(){var t=this,e=a.default.relatedShow(!1);this.setData({animationData:e},(function(){setTimeout((function(){t.setData({isClose:!1})}),200)}))},renderShowClick:function(t,e){var i=this;try{if(""===t||!t||"string"!=typeof t)throw"标题不能为空";if(""===e||!e||"string"!=typeof e)throw"内容不能为空";this.setData({isClose:!0,title:t,content:e},(function(){var t=a.default.relatedShow(!0);i.setData({animationData:t})}))}catch(t){}}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-info/index.js'});require("tool-package/pages/live-room/components/live-info/index.js");$gwx10_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_71 || [];
function gz$gwx10_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'operation__bar'])
Z([[7],[3,'goodsNum']])
Z([[2,'==='],[[7],[3,'roomStatus']],[1,1]])
Z(z[2])
Z([3,'likeClick'])
Z([3,'operation__item'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'likeCount']],[1,0]],[[7],[3,'isLikeAnimation']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_71=true;
var x=['./tool-package/pages/live-room/components/live-operation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_71_1()
var hAU=_n('view')
_rz(z,hAU,'class',0,e,s,gg)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,1,e,s,gg)){oBU.wxVkey=1
}
var cCU=_v()
_(hAU,cCU)
if(_oz(z,2,e,s,gg)){cCU.wxVkey=1
}
var oDU=_v()
_(hAU,oDU)
if(_oz(z,3,e,s,gg)){oDU.wxVkey=1
var lEU=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var aFU=_v()
_(lEU,aFU)
if(_oz(z,6,e,s,gg)){aFU.wxVkey=1
}
aFU.wxXCkey=1
_(oDU,lEU)
}
oBU.wxXCkey=1
cCU.wxXCkey=1
oDU.wxXCkey=1
_(r,hAU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-operation/index.wxml'] = [$gwx10_XC_71, './tool-package/pages/live-room/components/live-operation/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-operation/index.wxml'] = $gwx10_XC_71( './tool-package/pages/live-room/components/live-operation/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-operation/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-operation/index.js";define("tool-package/pages/live-room/components/live-operation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{roomStatus:{type:Number,value:1,observer:"channelInputText"},likeCount:{type:[String,Number],value:0},goodsNum:{type:Number,value:0},isMuted:{type:Boolean,value:!1},isRelation:{type:Boolean,value:!1}},data:{danmuSwitch:getApp().globalData.liveRoomDanmuSwitch,giveNum:0,isLikeAnimation:!1},methods:{openSeries:function(){this.triggerEvent("series")},clickChat:function(){this.data.danmuSwitch?wx.showToast({icon:"none",title:"评论系统升级中，暂无使用，给你带来不便还请谅解"}):(1!==this.data.roomStatus&&console.warn("直播结束"),this.data.isMuted&&console.warn("被禁言"),this.triggerEvent("send"))},clickCall:function(){this.data.danmuSwitch?wx.showToast({icon:"none",title:"功能升级中"}):this.triggerEvent("call")},likeClick:function(){var e=this;this.triggerEvent("like",{type:18,objectName:"AHLS:LikeMsg"});var t=this.data.giveNum+1;this.data.giveNum=t,this.setData({giveNum:t,isLikeAnimation:!0},(function(){setTimeout((function(){e.setData({isLikeAnimation:!1})}),1e3)}))},tranNumber:function(e,t){if(e*=1,isNaN(e))return"";if(t){if(e<1e4)return(Math.round(100*e)/100).toFixed(t);if(e<1e7)return(Math.round(e/100)/100).toFixed(t)+"万";if(e<1e8)return(Math.round(e/1e5)/100).toFixed(t)+"千万";if(e<1e9)return(Math.round(e/1e5)/100).toFixed(t)+"亿"}else{if(e<1e4)return e;if(e<1e5)return parseInt(e/1e3)/10+"万";if(e<1e7)return parseInt(e/1e4)+"万";if(e<1e8)return parseInt(e/1e7)+"千万";if(e<1e9)return parseInt(e/1e7)/10+"亿"}return parseInt(e/1e8)+"亿"}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-operation/index.js'});require("tool-package/pages/live-room/components/live-operation/index.js");$gwx10_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_72 || [];
function gz$gwx10_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
Z([[7],[3,'rangking']])
Z([3,'index'])
Z([3,'openRoomClick'])
Z([3,'ranking__item'])
Z([[7],[3,'item']])
Z([3,'ranking__user__info'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'livePublishStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'excellentAnchor']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_72=true;
var x=['./tool-package/pages/live-room/components/live-rank-anchor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_72_1()
var eHU=_v()
_(r,eHU)
if(_oz(z,0,e,s,gg)){eHU.wxVkey=1
}
var bIU=_v()
_(r,bIU)
if(_oz(z,1,e,s,gg)){bIU.wxVkey=1
var oJU=_v()
_(bIU,oJU)
var xKU=function(fMU,oLU,cNU,gg){
var oPU=_mz(z,'view',['bindtap',4,'class',1,'data-item',2],[],fMU,oLU,gg)
var cQU=_n('view')
_rz(z,cQU,'class',7,fMU,oLU,gg)
var oRU=_v()
_(cQU,oRU)
if(_oz(z,8,fMU,oLU,gg)){oRU.wxVkey=1
}
var lSU=_v()
_(cQU,lSU)
if(_oz(z,9,fMU,oLU,gg)){lSU.wxVkey=1
}
oRU.wxXCkey=1
lSU.wxXCkey=1
_(oPU,cQU)
_(cNU,oPU)
return cNU
}
oJU.wxXCkey=2
_2z(z,2,xKU,e,s,gg,oJU,'item','index','index')
}
eHU.wxXCkey=1
bIU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-rank-anchor/index.wxml'] = [$gwx10_XC_72, './tool-package/pages/live-room/components/live-rank-anchor/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-rank-anchor/index.wxml'] = $gwx10_XC_72( './tool-package/pages/live-room/components/live-rank-anchor/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-rank-anchor/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-rank-anchor/index.js";define("tool-package/pages/live-room/components/live-rank-anchor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../../requests/request.js")),n=o(require("../../../../../utils/debounce.js")),a=o(require("../../../../../utils/util.js")),i=o(require("../common-animation.js"));function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{},data:{animationData:{},liveId:0,rangkingIcon:["https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/0.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/1.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/2.png"],rangking:[],title:"",desc:""},methods:{renderShowClick:function(){this.getAnchor()},close:function(){this.setLayer(!1)},setLayer:function(e){var t,r=this;t=i.default.relatedShow(e),e?this.setData({isClose:e},(function(){r.setData({animationData:t})})):this.setData({animationData:t},(function(){setTimeout((function(){r.setData({isClose:e})}),220)}))},openRoomClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.item.liveId;this.triggerEvent("reload",t),this.setLayer(!1)}),300),getAnchor:function(){var n=this;return t(e().mark((function t(){var i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getLiveAnchorRank();case 3:if(!(i=e.sent).returncode){e.next=6;break}throw i;case 6:o=i.result.map((function(e){return e.vvCountFormat=a.default.handelViewCount(e.vvCount,1),e})),n.setData({rangking:o},(function(){n.data.isClose||n.setLayer(!0)})),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(0);case 12:case"end":return e.stop()}}),t,null,[[0,10]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-rank-anchor/index.js'});require("tool-package/pages/live-room/components/live-rank-anchor/index.js");$gwx10_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_73 || [];
function gz$gwx10_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_73=true;
var x=['./tool-package/pages/live-room/components/live-rank-user/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_73_1()
var tUU=_v()
_(r,tUU)
if(_oz(z,0,e,s,gg)){tUU.wxVkey=1
}
var eVU=_v()
_(r,eVU)
if(_oz(z,1,e,s,gg)){eVU.wxVkey=1
}
tUU.wxXCkey=1
eVU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-rank-user/index.wxml'] = [$gwx10_XC_73, './tool-package/pages/live-room/components/live-rank-user/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-rank-user/index.wxml'] = $gwx10_XC_73( './tool-package/pages/live-room/components/live-rank-user/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-rank-user/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-rank-user/index.js";define("tool-package/pages/live-room/components/live-rank-user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../common-animation.js"))&&t.__esModule?t:{default:t};Component({properties:{list:{type:Array,value:[]},isClose:{type:Boolean,value:!1,observer:"setLayer"}},data:{liveId:0,rangkingIcon:["https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/0.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/1.png","https://z.autoimg.cn/miniprogram_service/wxapp/live-room/rank_v2/2.png"]},methods:{close:function(){this.setLayer(!1)},renderShowClick:function(t){this.setData({rangking:t}),this.setLayer(!0)},setLayer:function(t){var a,i=this;a=e.default.relatedShow(t),t?this.setData({isClose:t},(function(){i.setData({animationData:a})})):this.setData({animationData:a},(function(){setTimeout((function(){i.setData({isClose:t})}),220)}))}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-rank-user/index.js'});require("tool-package/pages/live-room/components/live-rank-user/index.js");$gwx10_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_74 || [];
function gz$gwx10_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isClose']])
Z(z[0])
Z([[7],[3,'giftList']])
Z([3,'index'])
Z([3,'itemClick'])
Z([a,[3,'gift__item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'gift__item--active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'countFormat']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_74=true;
var x=['./tool-package/pages/live-room/components/live-relation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_74_1()
var oXU=_v()
_(r,oXU)
if(_oz(z,0,e,s,gg)){oXU.wxVkey=1
}
var xYU=_v()
_(r,xYU)
if(_oz(z,1,e,s,gg)){xYU.wxVkey=1
var oZU=_v()
_(xYU,oZU)
var f1U=function(h3U,c2U,o4U,gg){
var o6U=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],h3U,c2U,gg)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,7,h3U,c2U,gg)){l7U.wxVkey=1
}
l7U.wxXCkey=1
_(o4U,o6U)
return o4U
}
oZU.wxXCkey=2
_2z(z,2,f1U,e,s,gg,oZU,'item','index','index')
}
oXU.wxXCkey=1
xYU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-relation/index.wxml'] = [$gwx10_XC_74, './tool-package/pages/live-room/components/live-relation/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-relation/index.wxml'] = $gwx10_XC_74( './tool-package/pages/live-room/components/live-relation/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-relation/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-relation/index.js";define("tool-package/pages/live-room/components/live-relation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/defineProperty"),n=u(require("../../../../../requests/request.js")),a=u(require("../../../../../utils/debounce.js")),r=u(require("../../../../../utils/dayjs.js")),s=u(require("../common-animation.js"));function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{},data:{giftList:[],animationData:null,isClose:!1,checkIndex:-1},lifetimes:{detached:function(){this.__countDownTimer&&clearTimeout(this.__countDownTimer)}},methods:{showClick:function(){var e=this,t=this.data.giftList;t.length?this.setData({giftList:t.map((function(e){return e.isChecked=!1,e})),checkIndex:-1},(function(){e.countDownFunction(),e.setLayer(!0)})):this.getLiveGift()},closeClick:function(){this.setLayer(!1),this.__countDownTimer&&clearTimeout(this.__countDownTimer)},setLayer:function(e){var t,i=this;t=s.default.relatedShow(e),e?this.setData({isClose:e},(function(){i.setData({animationData:t})})):this.setData({animationData:t},(function(){setTimeout((function(){i.setData({isClose:e})}),220)}))},itemClick:(0,a.default)((function(e){var t=e.currentTarget.dataset.index,i=this.data.giftList,n=(0,r.default)().valueOf();i[t].expireTime>=n||this.setData({giftList:i.map((function(e,i){return e.isChecked=!1,i===t&&(e.isChecked=!0),e})),checkIndex:t})}),300),sendGift:(0,a.default)((function(e){var t=this,n=this.data,a=n.giftList,s=n.checkIndex;if(!(s<0)){var u=a[s],o=(0,r.default)().add(1,"minute").valueOf(),c="giftList[".concat(s,"].expireTime"),f="giftList[".concat(s,"].isChecked");this.setData(i(i({checkIndex:-1},c,o),f,!1),(function(){t.countDownFunction()}));var l={objectName:"AHLS:EXPLAINMSG",explainIdData:{explainType:1,explainId:u.id,explainName:u.name,explainUrl:u.url,explainUrlMini:u.urlMini}};this.triggerEvent("call",l)}}),300),countDownFunction:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.__countDownTimer&&clearTimeout(this.__countDownTimer),this.__countDownTimer=setTimeout((function(){var t=e.data.giftList,i=(0,r.default)().valueOf(),n=t.map((function(e){return e.expireTime&&e.expireTime>=i?e.countFormat=(0,r.default)(e.expireTime-i).format("mm:ss"):(e.expireTime=0,e.countFormat=""),e}));e.setData({giftList:n},(function(){e.countDownFunction(1e3)}))}),t)},getLiveGift:function(){var i=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getLiveGiftData({data:{giftType:1}});case 3:if(!(a=e.sent).returncode){e.next=6;break}throw a;case 6:i.setData({giftList:a.result,checkIndex:-1},(function(){i.setLayer(!0)})),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(0);case 11:case"end":return e.stop()}}),t,null,[[0,9]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-relation/index.js'});require("tool-package/pages/live-room/components/live-relation/index.js");$gwx10_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_75 || [];
function gz$gwx10_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'itemdata']],[[7],[3,'show']]])
Z([[6],[[7],[3,'itemdata']],[3,'inExplain']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_75=true;
var x=['./tool-package/pages/live-room/components/live-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_75_1()
var t9U=_v()
_(r,t9U)
if(_oz(z,0,e,s,gg)){t9U.wxVkey=1
var e0U=_v()
_(t9U,e0U)
if(_oz(z,1,e,s,gg)){e0U.wxVkey=1
}
e0U.wxXCkey=1
}
t9U.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-series/index.wxml'] = [$gwx10_XC_75, './tool-package/pages/live-room/components/live-series/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-series/index.wxml'] = $gwx10_XC_75( './tool-package/pages/live-room/components/live-series/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-series/index.js";define("tool-package/pages/live-room/components/live-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=n(require("../../../../../utils/util")),r=n(require("../../../../../utils/debounce"));n(require("../../../../../utils/cache/cacheutil"));function n(e){return e&&e.__esModule?e:{default:e}}var a="";function s(e){return["https://live-quotation.autohome.com.cn/final-price","https://quickapp-h5.autohome.com.cn/butie"].findIndex((function(t){return e.includes(t)}))}Component({properties:{itemdata:{type:[null,Object],value:null,observer:"hannelCardType"}},data:{show:!0},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1]}},methods:{hannelCardType:function(){var e=this.data.itemdata.isSeriesGood;a="xs_iOS_9999999999_XCXZBYXFKXJ_0000_uiflHFJD",0===e&&(a="xs_Mobile_9999999999_XCXMFCDJZBJ_0000_tL3M4jTm");var t=getCurrentPages(),i=t[t.length-1];getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:a,sourceid:i.data.sourceid})},closeTap:(0,r.default)((function(){this.setData({show:!1})}),300),seriesClick:(0,r.default)((function(e){var t=e.currentTarget.dataset.item;t.seriesId&&wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)})}),300),inquiryClick:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((n=r.currentTarget.dataset.item).isSeriesGood){e.next=12;break}if(6!==n.type){e.next=5;break}return this.openLiveInquiry(),e.abrupt("return");case 5:if(0!==(u=n.btnLink).indexOf("autohome://car/seriesmain")){e.next=9;break}return wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(n.seriesId)}),e.abrupt("return");case 9:return 1===s(n.btnLink)&&(u=n.btnLink.replace(/linkid=([^&]*)/,"linkid=".concat(a,"&keyid=44"))),i.default.sweetJumpToNext({jumptype:1,jumpto:u}),e.abrupt("return");case 12:getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a,seriesid:n.seriesId,sourceid:this.$page.data.sourceid}),getApp().inquiry({seriesid:n.seriesId,linkid:a});case 14:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),openLiveInquiry:function(){getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:a,sourceid:this.$page.data.sourceid,windowType:-2}),a?getApp().inquiry({windowType:-2,brandid:this.$page.data.brandid,seriesid:this.$page.data.seriesId,linkid:a}):wx.showToast({icon:"none",title:"该入口未传入linkid"})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-series/index.js'});require("tool-package/pages/live-room/components/live-series/index.js");$gwx10_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_76 || [];
function gz$gwx10_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'swiperChange'])
Z([3,'live__swiper'])
Z([3,'300'])
Z([1,true])
Z([[7],[3,'liveRoomList']])
Z([3,'roomId'])
Z([3,'refreshClick'])
Z([[7],[3,'liveRoomCurrent']])
Z([a,[3,'livechannel__'],[[7],[3,'index']]])
Z(z[8][2])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([[6],[[7],[3,'liveRoomList']],[3,'length']])
Z([3,'liveInfo'])
Z([3,'liveGoods'])
Z([3,'liveUserRangking'])
Z([3,'reloadClick'])
Z([3,'liveAnchorRanking'])
Z([3,'appInquiry'])
Z([3,'2000'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'2001'])
Z([3,'appGuideResubscribe'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_76=true;
var x=['./tool-package/pages/live-room/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_76_1()
var xCV=_mz(z,'swiper',['bindchange',0,'class',1,'duration',1,'vertical',2],[],e,s,gg)
var oDV=_v()
_(xCV,oDV)
var fEV=function(hGV,cFV,oHV,gg){
var oJV=_mz(z,'channel',['bind:refresh',6,'current',1,'id',2,'index',3,'itemdata',4],[],hGV,cFV,gg)
_(oHV,oJV)
return oHV
}
oDV.wxXCkey=4
_2z(z,4,fEV,e,s,gg,oDV,'item','index','roomId')
_(r,xCV)
var oBV=_v()
_(r,oBV)
if(_oz(z,11,e,s,gg)){oBV.wxVkey=1
var lKV=_n('live-info')
_rz(z,lKV,'id',12,e,s,gg)
_(oBV,lKV)
var aLV=_n('live-goods')
_rz(z,aLV,'id',13,e,s,gg)
_(oBV,aLV)
var tMV=_n('live-rank-user')
_rz(z,tMV,'id',14,e,s,gg)
_(oBV,tMV)
var eNV=_mz(z,'live-rank-anchor',['bind:reload',15,'id',1],[],e,s,gg)
_(oBV,eNV)
var bOV=_mz(z,'app-inquiry',['id',17,'zIndex',1],[],e,s,gg)
_(oBV,bOV)
var oPV=_mz(z,'app-user-login',['bind:success',19,'id',1,'zIndex',2],[],e,s,gg)
_(oBV,oPV)
var xQV=_n('app-guide-resubscribe')
_rz(z,xQV,'id',22,e,s,gg)
_(oBV,xQV)
}
var oRV=_n('app-privacy-setting')
_rz(z,oRV,'id',23,e,s,gg)
_(r,oRV)
oBV.wxXCkey=1
oBV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/index.wxml'] = [$gwx10_XC_76, './tool-package/pages/live-room/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/index.wxml'] = $gwx10_XC_76( './tool-package/pages/live-room/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/index.js";define("tool-package/pages/live-room/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../requests/request.js")),i=u(require("../../../service/user.js")),n=u(require("../../../utils/dayjs.js")),l=u(require("../../../utils/util.js")),s=require("../../../utils/ImageCommon.js");function u(e){return e&&e.__esModule?e:{default:e}}var c="https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png";function v(e){e.avator&&-1==e.avator.indexOf("http://")&&-1==e.avator.indexOf("https://")&&(e.avator="https://www.autoimg.cn/usercenter".concat(e.avator));var t,a,o,r,i="".concat(l.default.handelViewCount(e.livelookcount,1),"人次");return{roomId:e.liveid,roomStatus:e.livepublishstatus,liveState:e.liveState,data:{roomId:e.liveid,liveSessionId:l.default.guid(),liveAlbumId:e.livealbumid,liveFactStartTime:e.livefactstarttime,roomStatus:e.livepublishstatus,roomShowType:e.showtype,roomCover:e.livecover,roomTitle:e.livetitle,roomContent:e.liveintroduction,startTime:(0,n.default)(e.livestarttime).format("YYYY-MM-DD HH:mm"),startTimeStamp:(0,n.default)(e.livestarttime).valueOf(),liveFlvUrl:e.liveflvurl,videoHlsUrl:e.videohlsurl,videoDuration:e.videoduration,videoDurationFormat:(t=e.videoduration,a=Math.floor(t/60/60),o=Math.floor(t/60%60),r=Math.floor(t%60),"".concat(d(a),":").concat(d(o),":").concat(d(r))),liveClapCount:e.liveclapcount,liveClapCountFormat:l.default.handelViewCount(e.liveclapcount,1),liveState:e.liveState,liveSectorId:e.livesectorid,memberInfo:{dealerId:e.ownerid,businessFactoryId:e.business_factory_id,businessFactorySubject:e.business_factory_subject,authorType:e.authortype,authorId:e.liveanchorid,memberId:e.liveautohomeid,avatar:e.avator,nickname:e.livenickname,extendObj:{livelookcount:e.livevvcount,livelookcountFormat:l.default.handelViewCount(e.livevvcount)},extend:i},forwardInfo:{title:e.livetitle,imageUrl:e.livecover?s.ImageCommon.ConvartImage(e.livecover,"800x0_"):"-1",imageUrlResult:e.livecover?s.ImageCommon.ConvartImage(e.livecover,"800x0_"):c,path:"/tool-package/pages/live-room/index?objectid=".concat(e.liveid)},shareInfo:{title:e.livetitle,imageUrl:s.ImageCommon.ConvartImage(e.livecover,"800x0_"),path:"/tool-package/pages/live-room/index?objectid=".concat(e.liveid)}}}}function d(e){return e>9?e:"0".concat(e)}Page({data:{navigationBarHeight:0,objectid:0,liveRoomList:[],liveRoomCurrent:0,sourceid:0,forwardInfo:{imageUrlResult:c}},onLoad:function(e){var t=this;e=l.default.handleParameters(e);var a=parseInt(e.objectid||e.id),o=e.sourceid||0,r=e.seriesId||0,i=e.brandid||0,n=getApp().globalData.navigationBarHeight;this.setData({navigationBarHeight:n,objectid:a,sourceid:o,seriesId:r,brandid:i},(function(){t.getBaseData()})),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_livepage_pv",{objectid:a,sourceid:o}),e.pageShowId=getApp().AH_STAT.Event.stat("evt","show",e.pageShowId,e)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data,t=e.forwardInfo,a=e.liveRoomList,o=e.liveRoomCurrent,r=e.sourceid,n=a[o],l=n&&n.data?n.data.forwardInfo:{},s=this.data.objectid;try{var u=n.data,v=u.roomId,d=u.roomStatus,m=u.liveAlbumId,h=u.memberInfo.authorId,p=i.default.getUser();s=v,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_report_share_click",{userid:p?p.userid:0,roomId:v,roomStatus:d,authorId:h,liveAlbumId:m,sourceid:r})}catch(e){console.error("onShareAppMessage"),console.error(e)}return getApp().globalShareAction({title:l.title?["预告：","直播中：","回放：","直播中："][n.roomStatus]+l.title:"",imageUrl:l.imageUrl&&"-1"!=l.imageUrl&&(getApp().globalIsPc()||t.imageUrlResult==c)?l.imageUrl:t.imageUrlResult,path:n&&n.data?l.path:"/tool-package/pages/live-room/index?objectid=".concat(s)})},onShareTimeline:function(){var e=this.data,t=e.liveRoomList,a=e.liveRoomCurrent,o=e.sourceid,r=t[a],n=r&&r.data?r.data.forwardInfo:{},l=this.data.objectid;try{var s=r.data,u=s.roomId,c=s.roomStatus,v=s.liveAlbumId,d=s.memberInfo.authorId,m=i.default.getUser();l=u,getApp().AH_STAT.Event.stat("evt","click","auto_mini_live_report_share_click",{userid:m?m.userid:0,roomId:u,roomStatus:c,authorId:d,liveAlbumId:v,sourceid:o})}catch(e){console.error("onShareTimeline"),console.error(e)}return{title:n.title?["预告：","直播中：","回放：","直播中："][r.roomStatus]+n.title:"",imageUrl:n.imageUrl&&"-1"!=n.imageUrl?n.imageUrl:"",query:"objectid=".concat(l)}},reloadClick:function(e){var t=this,a=e.detail,o=this.data,r=o.liveRoomList,i=o.liveRoomCurrent,n=o.sourceid;a!==r[i].roomId&&this.setData({liveRoomList:[],liveRoomCurrent:0,objectid:a,sourceid:n},(function(){t.getBaseData()}))},refreshClick:function(e){this.getBaseData(e.detail)},loginSuccessClick:function(e){var t=this.data.liveRoomCurrent;this.selectComponent("#livechannel__".concat(t)).loginSuccessClick()},swiperChange:function(e){var t=this,a=e.detail.current,o=this.data.liveRoomList;this.data.liveRoomCurrent=a,this.setData({forwardInfo:{imageUrlResult:c},liveRoomCurrent:a},(function(){if(t.getBaseData(a),a===o.length-1){var e=o[o.length-1].data.liveFactStartTime;t.getLiveListByStatus(e)}}))},getBaseData:function(){var e=arguments,i=this;return o(t().mark((function o(){var n,l,s,u,c,d,m,h,p,f,g,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:-1,l=i.data.objectid){t.next=5;break}return i.getLiveListByStatus(),t.abrupt("return");case 5:return s=i.data,u=s.liveRoomList,c=s.liveRoomCurrent,n>=0&&(l=u[c].roomId),d=!1,m=0,h=null,p="liveRoomList[".concat(n>=0?n:0,"]"),t.prev=11,t.next=14,r.default.getLiveRoomState({data:{liveId:l}});case 14:if(!(f=t.sent).returncode){t.next=17;break}throw f;case 17:m=f.result.live_status,d=!0,t.next=24;break;case 21:t.prev=21,t.t0=t.catch(11),console.error(t.t0);case 24:return t.prev=24,t.next=27,r.default.getLiveRoomNew({data:{liveId:l}});case 27:if(!(g=t.sent).returncode&&g.result){t.next=30;break}throw g;case 30:b=g.result,d&&(b.livepublishstatus=m),h=v(b),t.next=37;break;case 35:t.prev=35,t.t1=t.catch(24);case 37:if(t.prev=37,!(n<0)){t.next=45;break}if(h&&h.liveState){t.next=43;break}return h&&!h.liveState&&wx.showToast({icon:"none",title:"直播已结束 为您推荐其他直播"}),i.getLiveListByStatus(),t.abrupt("return");case 43:return i.setData({liveRoomList:h?[h]:[{roomId:l,roomStatus:m,data:null}]},(function(){i.getLiveListByStatus()})),t.abrupt("return");case 45:return i.setData(a({},p,h||{roomId:l,roomStatus:m,data:null})),t.finish(37);case 47:case"end":return t.stop()}}),o,null,[[11,21],[24,35,37,47]])})))()},getLiveListByStatus:function(a){var i=this;return o(t().mark((function o(){var n,l,s,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=i.data,l=n.objectid,s=n.liveRoomList,t.prev=1,t.next=4,r.default.getLiveRoomList({data:{imei:getApp().globalData.openid,liveStatus:"1,2",showType:0,queryTest:0,pageSize:5,lastTime:a}});case 4:if(!(u=t.sent).returncode){t.next=7;break}throw u;case 7:c=u.result.filter((function(e){return e.liveid!==l})).map((function(e){return v(e)})),i.setData({liveRoomList:[].concat(e(s),e(c))}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0);case 14:case"end":return t.stop()}}),o,null,[[1,11]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/live-room/index.js'});require("tool-package/pages/live-room/index.js");$gwx10_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_77 || [];
function gz$gwx10_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[2,'?:'],[[2,'||'],[[7],[3,'scrollShowNav']],[[2,'==='],[[7],[3,'currentPage']],[1,'error']]],[1,'#fff'],[1,'']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'scrollShowNav']],[[2,'==='],[[7],[3,'currentPage']],[1,'error']]],[1,''],[1,'#fff']])
Z(z[0])
Z([[7],[3,'navTitle']])
Z([[2,'==='],[[7],[3,'currentPage']],[1,'error']])
Z([[7],[3,'errorMessage']])
Z([[2,'!=='],[[7],[3,'currentPage']],[1,'error']])
Z([3,'container_movecar'])
Z([3,'keyboardHideClick'])
Z([3,'car_container'])
Z([a,[3,'min-height: calc(100vh - '],[[2,'?:'],[[2,'==='],[[7],[3,'currentPage']],[1,'other']],[1,646],[1,575]],[3,'rpx);']])
Z([3,'brands'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[2,'==='],[[7],[3,'currentPage']],[1,'other']],[1,'-121'],[1,'-50']],[3,'rpx;']])
Z([[2,'==='],[[7],[3,'currentPage']],[1,'add']])
Z([a,[3,'num-box '],[[2,'?:'],[[2,'==='],[[7],[3,'currentPage']],[1,'add']],[1,'normal_margin'],[1,'']]])
Z([[7],[3,'carNumberList']])
Z([3,'index'])
Z([3,'keyboardShowClick'])
Z([a,[3,'nums_item '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'currentPage']],[1,'edit']],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'noProvNumber']],[3,'length']],[1,1]]]],[[2,'=='],[[6],[[7],[3,'noProvNumber']],[3,'length']],[1,6]]],[[2,'!'],[[7],[3,'newEenergy']]]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'currentPage']],[1,'edit']],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'noProvNumber']],[3,'length']],[1,1]]]],[[2,'=='],[[6],[[7],[3,'noProvNumber']],[3,'length']],[1,7]]]],[1,'edit_nums_item'],[1,'']]])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'keyboardShow']],[[2,'==='],[[7],[3,'index']],[[6],[[7],[3,'noProvNumber']],[3,'length']]]])
Z([[2,'=='],[[6],[[7],[3,'carNumberList']],[3,'length']],[1,6]])
Z([3,'changeNewEenergy'])
Z([3,'nums_item ev_car_num'])
Z([[2,'!'],[[7],[3,'newEenergy']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'keyboardShow']],[[7],[3,'newEenergy']]],[[2,'==='],[[6],[[7],[3,'noProvNumber']],[3,'length']],[1,6]]])
Z([[2,'==='],[[7],[3,'currentPage']],[1,'edit']])
Z([[7],[3,'auth']])
Z([[7],[3,'carNumber']])
Z([[7],[3,'infoId']])
Z([[7],[3,'newEenergy']])
Z([[2,'||'],[[7],[3,'seriesId']],[[6],[[7],[3,'seriesInfo']],[3,'seriesId']]])
Z([[7],[3,'userPhone']])
Z(z[14])
Z([3,'handleAddBtn'])
Z(z[29])
Z([[7],[3,'isLogin']])
Z([[7],[3,'keyboardShow']])
Z([[7],[3,'seriesInfo']])
Z([3,'getPhoneCallClick'])
Z([[7],[3,'pageHeight']])
Z(z[38])
Z(z[9])
Z([3,'plateNumInput'])
Z([3,'addPlate'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'newEenergy']]],[1,6],[1,7]])
Z([[7],[3,'noProvNumber']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_77=true;
var x=['./tool-package/pages/movecar-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_77_1()
var oVV=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'title',3],[],e,s,gg)
_(r,oVV)
var cTV=_v()
_(r,cTV)
if(_oz(z,5,e,s,gg)){cTV.wxVkey=1
var cWV=_n('page-nodata')
_rz(z,cWV,'text',6,e,s,gg)
_(cTV,cWV)
}
var hUV=_v()
_(r,hUV)
if(_oz(z,7,e,s,gg)){hUV.wxVkey=1
var oXV=_n('view')
_rz(z,oXV,'class',8,e,s,gg)
var aZV=_mz(z,'view',['bindtap',9,'class',1,'style',2],[],e,s,gg)
var e2V=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var b3V=_v()
_(e2V,b3V)
if(_oz(z,14,e,s,gg)){b3V.wxVkey=1
}
var o4V=_n('view')
_rz(z,o4V,'class',15,e,s,gg)
var o6V=_v()
_(o4V,o6V)
var f7V=function(h9V,c8V,o0V,gg){
var oBW=_mz(z,'view',['catch:tap',18,'class',1,'data-item',2],[],h9V,c8V,gg)
var lCW=_v()
_(oBW,lCW)
if(_oz(z,21,h9V,c8V,gg)){lCW.wxVkey=1
}
lCW.wxXCkey=1
_(o0V,oBW)
return o0V
}
o6V.wxXCkey=2
_2z(z,16,f7V,e,s,gg,o6V,'item','index','index')
var x5V=_v()
_(o4V,x5V)
if(_oz(z,22,e,s,gg)){x5V.wxVkey=1
var aDW=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,25,e,s,gg)){tEW.wxVkey=1
}
var eFW=_v()
_(aDW,eFW)
if(_oz(z,26,e,s,gg)){eFW.wxVkey=1
}
tEW.wxXCkey=1
eFW.wxXCkey=1
_(x5V,aDW)
}
x5V.wxXCkey=1
_(e2V,o4V)
b3V.wxXCkey=1
_(aZV,e2V)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,27,e,s,gg)){t1V.wxVkey=1
var bGW=_mz(z,'movecar-edit',['auth',28,'carNumber',1,'infoId',2,'newEenergy',3,'seriesId',4,'userPhone',5],[],e,s,gg)
_(t1V,bGW)
}
else if(_oz(z,34,e,s,gg)){t1V.wxVkey=2
var oHW=_mz(z,'movecar-add',['bind:clickAdd',35,'carNumber',1,'isLogin',2,'keyboardShow',3,'seriesInfo',4],[],e,s,gg)
_(t1V,oHW)
}
else{t1V.wxVkey=3
var xIW=_mz(z,'movecar-other',['bind:call',40,'pageHeight',1],[],e,s,gg)
_(t1V,xIW)
}
t1V.wxXCkey=1
t1V.wxXCkey=3
t1V.wxXCkey=3
t1V.wxXCkey=3
_(oXV,aZV)
var lYV=_v()
_(oXV,lYV)
if(_oz(z,42,e,s,gg)){lYV.wxVkey=1
var oJW=_mz(z,'keyboard',['bind:close',43,'bind:get',1,'boardName',2,'maxLength',3,'textValue',4],[],e,s,gg)
_(lYV,oJW)
}
var fKW=_mz(z,'app-user-login',['bind:success',48,'id',1],[],e,s,gg)
_(oXV,fKW)
lYV.wxXCkey=1
lYV.wxXCkey=3
_(hUV,oXV)
}
var cLW=_n('app-privacy-setting')
_rz(z,cLW,'id',50,e,s,gg)
_(r,cLW)
cTV.wxXCkey=1
cTV.wxXCkey=3
hUV.wxXCkey=1
hUV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/movecar-code/index.wxml'] = [$gwx10_XC_77, './tool-package/pages/movecar-code/index.wxml'];else __wxAppCode__['tool-package/pages/movecar-code/index.wxml'] = $gwx10_XC_77( './tool-package/pages/movecar-code/index.wxml' );
	;__wxRoute = "tool-package/pages/movecar-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/movecar-code/index.js";define("tool-package/pages/movecar-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../utils/debounce.js")),n=u(require("../../../requests/request")),s=u(require("../../../service/user")),o=u(require("../../../utils/util.js")),i=u(require("../../../utils/log.js"));function u(e){return e&&e.__esModule?e:{default:e}}var c=[],d={add:"auto_mini_move_car_create_page_pv",edit:"auto_mini_edit_move_car_page_pv",other:"auto_mini_please_move_car_page_pv"};function l(e){wx.showToast({icon:"none",title:e})}Page({data:{_phone_loading:!1,errorMessage:"",currentPage:"add",codeTimeCount:60,scrollShowNav:!1,userInfo:null,moveUserPhone:"",newEenergy:!1,carNumber:"",carNumberList:["","","","","",""],noProvNumber:"",provPopShow:!1,keyboardShow:!1,selectedProv:"京",shortCityArr:["京","津","沪","冀","晋","蒙","辽","吉","黑","苏","浙","皖","闽","赣","鲁","豫","鄂","湘","粤","琼","渝","川","贵","云","桂","陕","甘","青","宁","新","藏","","","","",""],seriesInfo:null,navTitle:"生成挪车码",isLogin:!1,navigationBarHeight:getApp().globalData.navigationBarHeight,windowHeight:getApp().globalData.windowHeight},onLoad:function(e){var a=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=o.default.handleParameters(e),a._options=e,a.setData({infoId:e.infoId}),s.default.isLogin()){t.next=7;break}return wx.hideKeyboard(),s.default.appLogin({statArgv:{source:0}}),t.abrupt("return");case 7:return a.setData({isLogin:!0}),t.next=10,a.pageInit(e);case 10:getApp().AH_STAT.Event.stat("evt","pv",d[a.data.currentPage],{title:a.data.selectedProv||""});case 11:case"end":return t.stop()}}),r)})))()},onShow:function(){var e=this.data,t=e.selectedSpec,r=e.pageWaitForLogin;t&&(this.setData({seriesInfo:t}),this.data.selectedSpec=""),r&&(this.pageInit(this._options),s.default.isLogin()&&this.setData({isLogin:!0}),this.data.pageWaitForLogin=!1)},loginSuccessClick:function(){this.pageInit(this._options),this.setData({isLogin:!0})},pageInit:function(a){var n=this;return r(t().mark((function r(){var o,i,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s.default.getUser();case 2:if(o=t.sent,n.setData(e(e({},a),{},{auth:o.session,newEenergy:!(!a.newEenergy||"true"!==a.newEenergy),navTitle:a.openFrom?"编辑挪车码":"生成挪车码",carNumber:a.numberPlate||""})),a.openFrom){t.next=9;break}return t.next=7,n.onGetMoveCarPhone();case 7:t.next=11;break;case 9:i=a.numberPlate.split(""),n.setData({selectedProv:i[0],carNumberList:i.splice(1)},(function(){n.setData({noProvNumber:n.data.carNumberList.join("")})}));case 11:(u=n.createSelectorQuery()).select(".container_movecar").boundingClientRect(),u.exec((function(e){if(e&&e.length&&e[0]){var t=e[0];n.setData({pageHeight:t.height})}}));case 14:case"end":return t.stop()}}),r)})))()},getPhoneNumberByInfoId:function(){var e=arguments,a=this;return r(t().mark((function r(){var s,o,i,u,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=e.length>0&&void 0!==e[0]?e[0]:null,!a.data._phone_loading){t.next=3;break}return t.abrupt("return");case 3:if(a.data._phone_loading=!0,o=a.data,i=o.infoId,u=o.auth,c="",t.prev=6,!a.data.moveUserPhone){t.next=11;break}c=a.data.moveUserPhone,t.next=17;break;case 11:return t.next=13,n.default.getMoveCarVirtualTel({data:{infoId:i,auth:u}});case 13:if(!(d=t.sent).returncode){t.next=16;break}throw d;case 16:d.result.tel_x&&(a.data.moveUserPhone=d.result.tel_x,c=d.result.tel_x);case 17:t.next=23;break;case 19:t.prev=19,t.t0=t.catch(6),console.error(t.t0),t.t0.returncode&&t.t0.message&&l(t.t0.message);case 23:return t.prev=23,a.data._phone_loading=!1,s&&s(c),t.finish(23);case 27:case"end":return t.stop()}}),r,null,[[6,19,23,27]])})))()},onGetMoveCarPhone:function(){var e=this;return r(t().mark((function r(){var a,s,o,u,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,s=a.infoId,o=a.auth,t.prev=1,t.next=4,n.default.getMoveCarPlate({data:{infoId:s,auth:o}});case 4:u=t.sent,c="",d=null,t.t0=u.returncode,t.next=0===t.t0?10:1===t.t0?14:2===t.t0?17:20;break;case 10:return c="other",u.result.numberPlate&&(d=u.result.numberPlate.split("")),e.setData({navTitle:"请他挪车",selectedProv:d?d[0]:"",currentPage:c,carNumberList:d?d.splice(1).join(""):[],moveUserPhone:0===u.returncode?u.result.tel_x:"",newEenergy:u.result.newEnergy}),t.abrupt("break",23);case 14:return c="add",e.setData({currentPage:c}),t.abrupt("break",23);case 17:return c="edit",wx.redirectTo({url:"/tool-package/pages/mycode/index"}),t.abrupt("break",23);case 20:return e.setData({navTitle:"汽车之家",currentPage:"error",errorMessage:u.message}),i.default.error(JSON.stringify({returncode:u.returncode,message:u.message,infoId:s,auth:o})),t.abrupt("break",23);case 23:t.next=30;break;case 25:t.prev=25,t.t1=t.catch(1),console.error(t.t1),e.setData({navTitle:"汽车之家",currentPage:"error",errorMessage:"网络错误，请稍后重试"}),i.default.error(JSON.stringify({returncode:-1,message:"接口调用发生了错误",infoId:s,auth:o}));case 30:case"end":return t.stop()}}),r,null,[[1,25]])})))()},handleAddBtn:function(e){var a=this;return r(t().mark((function r(){var s,o,i,u,c,d,h,p,g,f,v,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=a.data,o=s.infoId,i=s.auth,u=s.newEenergy,c=s.seriesInfo,d=s.carNumber,h=s.seriesId,p=void 0===h?"":h,g=s.selectedProv,f=e.detail,t.prev=2,t.next=5,n.default.movecarAddUser({data:{auth:i,phone:f,number_plate:d,series_id:c?c.seriesid:p,info_id:o,new_energy:u}});case 5:if(0===(v=t.sent).returncode){t.next=8;break}return t.abrupt("return");case 8:b=(b=v.result.numberPlate).split(""),a.setData({selectedProv:b[0],carNumberList:b.splice(1),newEenergy:v.result.newEnergy,userPhone:v.result.phone},(function(){l("已生成"),getApp().AH_STAT.Event.stat("evt","click","auto_mini_move_car_create_page_click",{title:g}),wx.redirectTo({url:"/tool-package/pages/mycode/index"})})),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(2),console.error(t.t0);case 16:case"end":return t.stop()}}),r,null,[[2,13]])})))()},plateNumInput:function(e){var t=this,r=this.data,a=r.selectedProv,n=r.openFrom,s=e.detail.split("");(s.length<c.length||n)&&(this.data.carNumberList=["","","","","",""]),s.map((function(e,r){t.data.carNumberList[r]=e})),c=s,this.setData({carNumberList:this.data.carNumberList,carNumber:a+this.data.carNumberList.join(""),noProvNumber:e.detail})},getPhoneCallClick:(0,a.default)((function(){getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):this.getPhoneNumberByInfoId((function(e){e&&wx.makePhoneCall({phoneNumber:e})}))})),selectCarInfo:(0,a.default)((function(){s.default.isLogin()?wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec"}):s.default.appLogin({statArgv:{source:0}})}),300),changeNewEenergy:function(){var e=this;s.default.isLogin()?"edit"!==this.data.currentPage&&"add"!==this.data.currentPage||this.setData({newEenergy:!this.data.newEenergy},(function(){e.data.keyboardShow||e.keyboardShowClick()})):s.default.appLogin({statArgv:{source:0}})},provSelect:(0,a.default)(r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.hideKeyboard(),"edit"===this.data.currentPage||"add"===this.data.currentPage){e.next=3;break}return e.abrupt("return");case 3:if(s.default.isLogin()){e.next=6;break}return s.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:this.setData({provPopShow:!0});case 7:case"end":return e.stop()}}),e,this)}))),300),hideProvSelect:(0,a.default)((function(){this.setData({provPopShow:!1})}),300),selectProvOption:(0,a.default)((function(e){var t=e.currentTarget.dataset.item;this.setData({selectedProv:t}),this.hideProvSelect(),this.keyboardShowClick()}),300),keyboardShowClick:(0,a.default)(r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.hideKeyboard(),"edit"===this.data.currentPage||"add"===this.data.currentPage){e.next=3;break}return e.abrupt("return");case 3:if(s.default.isLogin()){e.next=6;break}return s.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:if(!this.data.keyboardShow){e.next=10;break}return console.log("已经显示了，不再渲染"),e.abrupt("return");case 10:this.setData({keyboardShow:!0});case 11:case"end":return e.stop()}}),e,this)}))),300),keyboardHideClick:(0,a.default)((function(){wx.hideKeyboard(),this.setData({keyboardShow:!1})}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/movecar-code/index.js'});require("tool-package/pages/movecar-code/index.js");$gwx10_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_78 || [];
function gz$gwx10_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'scrollShowNav']],[1,'#fff'],[1,'']])
Z([3,'我的挪车码'])
Z([[6],[[7],[3,'myCodeList']],[3,'length']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'==='],[[6],[[7],[3,'myCodeList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_78=true;
var x=['./tool-package/pages/mycode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_78_1()
var oPW=_mz(z,'app-navigation',['back',-1,'home',-1,'background',0,'title',1],[],e,s,gg)
_(r,oPW)
var oNW=_v()
_(r,oNW)
if(_oz(z,2,e,s,gg)){oNW.wxVkey=1
}
var cOW=_v()
_(r,cOW)
if(_oz(z,3,e,s,gg)){cOW.wxVkey=1
var lQW=_n('app-nodata')
_rz(z,lQW,'text',4,e,s,gg)
_(cOW,lQW)
}
var aRW=_n('app-user-login')
_rz(z,aRW,'id',5,e,s,gg)
_(r,aRW)
var tSW=_n('app-privacy-setting')
_rz(z,tSW,'id',6,e,s,gg)
_(r,tSW)
oNW.wxXCkey=1
cOW.wxXCkey=1
cOW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/mycode/index.wxml'] = [$gwx10_XC_78, './tool-package/pages/mycode/index.wxml'];else __wxAppCode__['tool-package/pages/mycode/index.wxml'] = $gwx10_XC_78( './tool-package/pages/mycode/index.wxml' );
	;__wxRoute = "tool-package/pages/mycode/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/mycode/index.js";define("tool-package/pages/mycode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../utils/util.js")),n=s(require("../../../requests/request")),a=s(require("../../../service/user"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{myCodeList:[],pageLoading:!0,firstShow:!0},onLoad:function(){var r=this;return t(e().mark((function n(){var s;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,a.default.getUser();case 2:if((s=n.sent).session){n.next=6;break}return a.default.appLogin({statArgv:{source:0}}),n.abrupt("return");case 6:r.setData({auth:s.session,firstShow:!1},t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getMyMoveCarCode();case 2:getApp().AH_STAT.Event.stat("evt","pv","auto_mini_my_move_car_page_pv");case 3:case"end":return e.stop()}}),t)}))));case 7:case"end":return n.stop()}}),n)})))()},onShow:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.data.firstShow){e.next=3;break}return e.next=3,r.getMyMoveCarCode();case 3:case"end":return e.stop()}}),t)})))()},getMyMoveCarCode:function(){var r=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getUserMoveCarCode({data:{auth:r.data.auth}});case 3:if(0===(a=e.sent).returncode){e.next=6;break}return e.abrupt("return");case 6:console.log(a.result,"res---所有挪车码"),r.setData({myCodeList:a.result,pageLoading:!1}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),console.error(e.t0);case 13:case"end":return e.stop()}}),t,null,[[0,10]])})))()},handleEdit:function(e){var t=e.currentTarget.dataset.item,n=r.default.setQueryParam({infoId:t.infoId,openFrom:1,currentPage:"edit",userPhone:t.phone,numberPlate:t.numberPlate,newEenergy:t.newEnergy,seriesId:t.seriesId});getApp().AH_STAT.Event.stat("evt","click","auto_mini_my_move_car_page_edit_click"),wx.navigateTo({url:"/tool-package/pages/movecar-code/index".concat(n)})},getUserInfo:function(e){console.log(e),this.setData({userInfo:e.detail.userInfo})}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/mycode/index.js'});require("tool-package/pages/mycode/index.js");$gwx10_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_79 || [];
function gz$gwx10_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navTitle']])
Z([[7],[3,'confirmLayerShow']])
Z([[7],[3,'deleteLayerShow']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_79=true;
var x=['./tool-package/pages/oilsecure/card-edit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_79_1()
var xWW=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xWW)
var bUW=_v()
_(r,bUW)
if(_oz(z,3,e,s,gg)){bUW.wxVkey=1
}
var oVW=_v()
_(r,oVW)
if(_oz(z,4,e,s,gg)){oVW.wxVkey=1
}
var oXW=_n('app-privacy-setting')
_rz(z,oXW,'id',5,e,s,gg)
_(r,oXW)
bUW.wxXCkey=1
oVW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/card-edit/index.wxml'] = [$gwx10_XC_79, './tool-package/pages/oilsecure/card-edit/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/card-edit/index.wxml'] = $gwx10_XC_79( './tool-package/pages/oilsecure/card-edit/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/card-edit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/card-edit/index.js";define("tool-package/pages/oilsecure/card-edit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../utils/debounce.js")),a=s(require("../../../../requests/request")),i=s(require("../../../../utils/util.js")),o=require("../../../utils/helper.js");function s(e){return e&&e.__esModule?e:{default:e}}var u;Page({data:{oilCode:"",navTitle:"",submitOilCode:"",submitPhone:"",confirmLayerShow:!1,deleteLayerShow:!1},onLoad:(u=n(t().mark((function e(n){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:this.setPageType(n),n.oilCode&&this.getOilCardInfo(n);case 4:case"end":return e.stop()}}),e,this)}))),function(e){return u.apply(this,arguments)}),onShow:function(){},cinSubmitInfo:function(t){var n=t.detail.value,r=t.currentTarget.dataset.type;this.setData(e({},r,n))},noTap:function(){},setPageType:function(e){e.oilCode=e.oilCode||"",this.setData({oilCode:e.oilCode,navTitle:e.oilCode?"编辑油卡":"添加油卡"})},getUserInfo:function(){var e=this;return n(t().mark((function n(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,o.getUserInfo)();case 2:(r=t.sent).userid&&(i.default.bindUserInfo(),e.setData({myInfo:r}));case 4:case"end":return t.stop()}}),n)})))()},toPolicy:(0,r.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat("https://mobile.app.autohome.com.cn/set_v7.5.0/html/protocols.json")})}),300),showConfirmLayer:(0,r.default)((function(){this.setData({confirmLayerShow:!0})}),300),hideConfirmLayer:(0,r.default)((function(){this.setData({confirmLayerShow:!1})}),300),showDeleteLayer:(0,r.default)((function(){this.setData({deleteLayerShow:!0})}),300),hideDeleteLayer:(0,r.default)((function(){this.setData({deleteLayerShow:!1})}),300),deleteCard:(0,r.default)((function(){this.addOrDeleteOilcardInfo("delete"),this.hideDeleteLayer()}),300),setCardInfo:(0,r.default)((function(){this.hideConfirmLayer(),this.addOrDeleteOilcardInfo("add")}),300),getOilCardInfo:function(e){var r=this;return n(t().mark((function n(){var a,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("回显油卡信息"),a=e.id,i=e.oilNum,o=e.mobile,r.setData({id:a,submitOilCode:i,submitPhone:o});case 3:case"end":return t.stop()}}),n)})))()},addOrDeleteOilcardInfo:function(e){var r=this;return n(t().mark((function n(){var i,o,s,u,c,d,l,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,i=r.data,o=i.submitOilCode,s=i.submitPhone,u=i.myInfo,c=u.userid,d=u.nickname,l={oilNum:o,userId:c,platform:"706"},"add"!==e){t.next=11;break}return l.mobile=s,l.userName=d,t.next=8,a.default.addOilcard({data:l});case 8:f=t.sent,t.next=15;break;case 11:return l.id=r.data.id,t.next=14,a.default.deleteOilcard({data:l});case 14:f=t.sent;case 15:return console.log(f,"油卡信息"),t.next=18,wx.showToast({icon:"none",title:f.message});case 18:2e4===f.status&&setTimeout((function(){wx.navigateBack()}),1e3),t.next=25;break;case 21:throw t.prev=21,t.t0=t.catch(0),wx.showToast({icon:"none",title:res.message}),t.t0;case 25:case"end":return t.stop()}}),n,null,[[0,21]])})))()}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/card-edit/index.js'});require("tool-package/pages/oilsecure/card-edit/index.js");$gwx10_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_80 || [];
function gz$gwx10_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'油卡管理'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'oilList']])
Z([3,'index'])
Z([3,'handleOilCard'])
Z([a,[3,'list__item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'cardType']],[1,1]],[1,'zsh'],[1,'zsy']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_80=true;
var x=['./tool-package/pages/oilsecure/card-manage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_80_1()
var cZW=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cZW)
var h1W=_mz(z,'app-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,h1W)
var o2W=_v()
_(r,o2W)
var c3W=function(l5W,o4W,a6W,gg){
var e8W=_mz(z,'view',['bindtap',8,'class',1,'data-item',2],[],l5W,o4W,gg)
var b9W=_v()
_(e8W,b9W)
if(_oz(z,11,l5W,o4W,gg)){b9W.wxVkey=1
}
b9W.wxXCkey=1
_(a6W,e8W)
return a6W
}
o2W.wxXCkey=2
_2z(z,6,c3W,e,s,gg,o2W,'item','index','index')
var o0W=_n('app-privacy-setting')
_rz(z,o0W,'id',12,e,s,gg)
_(r,o0W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/card-manage/index.wxml'] = [$gwx10_XC_80, './tool-package/pages/oilsecure/card-manage/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/card-manage/index.wxml'] = $gwx10_XC_80( './tool-package/pages/oilsecure/card-manage/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/card-manage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/card-manage/index.js";define("tool-package/pages/oilsecure/card-manage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../../utils/debounce.js")),i=o(require("../../../../requests/request")),s=o(require("../../../../utils/util.js")),u=require("../../../utils/helper.js");function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!1,networkFailed:!1,oilList:[]},onLoad:(t=n(r().mark((function e(t){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:return e.next=4,this.getOilCardList();case 4:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)}),onShow:(e=n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.data.myInfo){e.next=3;break}return e.next=3,this.getOilCardList();case 3:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),getUserInfo:function(){var e=this;return n(r().mark((function t(){var n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,u.getUserInfo)();case 2:(n=t.sent).userid&&(s.default.bindUserInfo(),e.setData({myInfo:n}));case 4:case"end":return t.stop()}}),t)})))()},getOilCardList:function(){var e=this;return n(r().mark((function t(){var n,a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.data.myInfo,t.next=4,i.default.getOilCardlist({data:{userId:n.userid,platform:"706"}});case 4:a=t.sent,console.log(a,"listoil"),e.setData({oilList:a.data}),t.next=12;break;case 9:throw t.prev=9,t.t0=t.catch(0),t.t0;case 12:case"end":return t.stop()}}),t,null,[[0,9]])})))()},toAddCard:(0,a.default)((function(){var e=this.data.myInfo,t=e.userid,r=e.nickname,n=s.default.queryString({userid:t,nickname:r});wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?".concat(n)})}),300),toEditCard:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,r=t.id,n=t.oilNum,a=t.mobile,i=s.default.queryString({id:r,oilNum:n,mobile:a,oilCode:"123"});wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?".concat(i)})}),300),handleOilCard:(0,a.default)((function(e){console.log(1)}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/card-manage/index.js'});require("tool-package/pages/oilsecure/card-manage/index.js");$gwx10_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_81 || [];
function gz$gwx10_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'油卡充值'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_81=true;
var x=['./tool-package/pages/oilsecure/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_81_1()
var oBX=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oBX)
var fCX=_n('app-privacy-setting')
_rz(z,fCX,'id',3,e,s,gg)
_(r,fCX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/index/index.wxml'] = [$gwx10_XC_81, './tool-package/pages/oilsecure/index/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/index/index.wxml'] = $gwx10_XC_81( './tool-package/pages/oilsecure/index/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/index/index.js";define("tool-package/pages/oilsecure/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../../../utils/debounce.js")),a=(o(require("../../../../utils/util.js")),require("../../../utils/helper.js")),r=o(require("../../../../requests/request"));function o(e){return e&&e.__esModule?e:{default:e}}var i;Page({data:{myInfo:"",list:[{price:"100",sellPrice:"96"},{price:"200",sellPrice:"198"},{price:"500",sellPrice:"490"},{price:"1000",sellPrice:"960"}],clickIndex:"",statementChecked:!0},onLoad:function(e){},onReady:function(){},onShow:(i=t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUserInfo();case 2:return e.next=4,this.getQueryPrice();case 4:case"end":return e.stop()}}),t,this)}))),function(){return i.apply(this,arguments)}),getUserInfo:function(){var n=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getUserInfo)();case 2:(r=e.sent).userid&&n.setData({myInfo:r});case 4:case"end":return e.stop()}}),t)})))()},getQueryPrice:function(){var n=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.data.myInfo,e.prev=1,e.next=4,r.default.getQueryPrice({data:{platform:"706"}});case 4:a=e.sent,console.log(a,"miane"),e.next=11;break;case 8:throw e.prev=8,e.t0=e.catch(1),e.t0;case 11:case"end":return e.stop()}}),t,null,[[1,8]])})))()},handleItem:function(e){var t=e.currentTarget.dataset.index;this.setData({clickIndex:t})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},toLogin:function(){wx.navigateTo({url:"/view/login/login?noauth=1"})},toOrder:(0,n.default)((function(){this.data.myInfo.userid?console.log("充值订单是H5"):this.toLogin()}),300),toCardEdit:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/card-edit/index?type=add"}):this.toLogin()}),300),toCardManage:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/card-manage/index"}):this.toLogin()}),300),toTicketManage:(0,n.default)((function(){this.data.myInfo.userid?wx.navigateTo({url:"/tool-package/pages/oilsecure/ticket-manage/index"}):this.toLogin()}),300),toServiceAgreement:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("http://platform.app.autohome.com.cn/platform_v8.2.0/api/addoil/agree"))})}),300),toCommonProblem:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://wz.autohome.com.cn/topic/2020/11/cfw-oilcard-charge/#/notice"))})})),callCustomerService:(0,n.default)((function(){getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:"400-866-2126"})}))});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/index/index.js'});require("tool-package/pages/oilsecure/index/index.js");$gwx10_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_82 || [];
function gz$gwx10_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'优惠券'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'空空如也，去看看别的吧'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_82=true;
var x=['./tool-package/pages/oilsecure/ticket-manage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_82_1()
var hEX=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hEX)
var oFX=_mz(z,'app-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oFX)
var cGX=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var oHX=_n('oil-ticket')
_(cGX,oHX)
var lIX=_n('list-nodata')
_rz(z,lIX,'text',8,e,s,gg)
_(cGX,lIX)
_(r,cGX)
var aJX=_n('app-privacy-setting')
_rz(z,aJX,'id',9,e,s,gg)
_(r,aJX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/ticket-manage/index.wxml'] = [$gwx10_XC_82, './tool-package/pages/oilsecure/ticket-manage/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/ticket-manage/index.wxml'] = $gwx10_XC_82( './tool-package/pages/oilsecure/ticket-manage/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/ticket-manage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/ticket-manage/index.js";define("tool-package/pages/oilsecure/ticket-manage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=getApp().globalData.navigationBarHeight;Page({data:{navigationBarHeight:n,networkAwait:!1,networkFailed:!1},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/ticket-manage/index.js'});require("tool-package/pages/oilsecure/ticket-manage/index.js");$gwx10_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_83 || [];
function gz$gwx10_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([3,'订单'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_83=true;
var x=['./tool-package/pages/order/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_83_1()
var eLX=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'title',3],[],e,s,gg)
_(r,eLX)
var bMX=_mz(z,'app-user-login',['bind:success',5,'id',1],[],e,s,gg)
_(r,bMX)
var oNX=_n('app-privacy-setting')
_rz(z,oNX,'id',7,e,s,gg)
_(r,oNX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/order/list.wxml'] = [$gwx10_XC_83, './tool-package/pages/order/list.wxml'];else __wxAppCode__['tool-package/pages/order/list.wxml'] = $gwx10_XC_83( './tool-package/pages/order/list.wxml' );
	;__wxRoute = "tool-package/pages/order/list";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/order/list.js";define("tool-package/pages/order/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("../../../service/user")),t=a(require("../../../utils/debounce.js"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{navList:[{key:"fuel",value:"到站加油订单"},{key:"order",value:"购车补贴订单"},{key:"inquiry",value:"询价订单"},{key:"carWash",value:"洗车订单"}]},onLoad:function(e){},tapNav:(0,t.default)(function(){var t=r(e().mark((function r(t){var a,o,i,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.currentTarget.dataset.key,e.next=3,n.default.getUser();case 3:if((o=e.sent)&&o.userid){e.next=7;break}return n.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 7:"inquiry"===a?wx.navigateTo({url:"/tool-package/pages/i-inquiry/index"}):"order"===a?wx.navigateTo({url:"/view/wxpay/h5/index?pvEvent=auto_mini_mine_my_order_pv&returnUrl=".concat(encodeURIComponent("https://dealer.m.autohome.com.cn/jiajiago/orderList"))}):"quotation"===a?(i=n.default.getUser(),u="https://dealer.m.autohome.com.cn/buycarnoworry/pricelist?mini=1#".concat(i.phone),wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent(u))})):"carWash"===a?("https://vip.autohome.com.cn/member/coupons",wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent("https://vip.autohome.com.cn/member/coupons"))})):"fuel"==a&&("https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderlist?cityId=&pvareaid=&miniprogramsource=wxautohome",wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&hideShareMenu=1&url=".concat(encodeURIComponent("https://yczj.m.autohome.com.cn/topic/cfw-lp-oil/#/orderlist?cityId=&pvareaid=&miniprogramsource=wxautohome"))}));case 8:case"end":return e.stop()}}),r)})));return function(e){return t.apply(this,arguments)}}(),300),loginSuccessClick:function(){}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/order/list.js'});require("tool-package/pages/order/list.js");$gwx10_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_84 || [];
function gz$gwx10_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_84=true;
var x=['./tool-package/pages/video-column/component/authors/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_84_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/video-column/component/authors/index.wxml'] = [$gwx10_XC_84, './tool-package/pages/video-column/component/authors/index.wxml'];else __wxAppCode__['tool-package/pages/video-column/component/authors/index.wxml'] = $gwx10_XC_84( './tool-package/pages/video-column/component/authors/index.wxml' );
	;__wxRoute = "tool-package/pages/video-column/component/authors/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/video-column/component/authors/index.js";define("tool-package/pages/video-column/component/authors/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{list:Array},data:{},methods:{authorTap:(0,a.default)(function(){var e=t(r().mark((function e(t){var a;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=t.currentTarget.dataset.item.authorId,wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=0&memberid=".concat(a,"&identitytype=10")});case 2:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}(),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/video-column/component/authors/index.js'});require("tool-package/pages/video-column/component/authors/index.js");$gwx10_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_85 || [];
function gz$gwx10_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_85=true;
var x=['./tool-package/pages/video-column/component/previous/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_85_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/video-column/component/previous/index.wxml'] = [$gwx10_XC_85, './tool-package/pages/video-column/component/previous/index.wxml'];else __wxAppCode__['tool-package/pages/video-column/component/previous/index.wxml'] = $gwx10_XC_85( './tool-package/pages/video-column/component/previous/index.wxml' );
	;__wxRoute = "tool-package/pages/video-column/component/previous/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/video-column/component/previous/index.js";define("tool-package/pages/video-column/component/previous/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{list:Array},data:{},methods:{videoTap:(0,t.default)((function(e){var t=e.currentTarget.dataset.item.biz_id;wx.navigateTo({url:"/detailpackage/pages/original-video/index?cjhtype=0&id=".concat(t)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/video-column/component/previous/index.js'});require("tool-package/pages/video-column/component/previous/index.js");$gwx10_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_86 || [];
function gz$gwx10_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'car'])
Z(z[0])
Z([1,false])
Z([[7],[3,'showNavInfo']])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page-content'])
Z([3,'column-box'])
Z([[6],[[7],[3,'columnInfos']],[3,'authors']])
Z([[6],[[7],[3,'videoData']],[3,'playing']])
Z([3,'column-previous'])
Z([[7],[3,'videoList']])
Z([[2,'>'],[[6],[[7],[3,'videoList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
Z([3,'appGuideResubscribe'])
Z([3,'8000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_86=true;
var x=['./tool-package/pages/video-column/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_86_1()
var cRX=_mz(z,'app-navigation',['back',0,'background',1,'from',1,'home',2,'share',3],[],e,s,gg)
var hSX=_v()
_(cRX,hSX)
if(_oz(z,5,e,s,gg)){hSX.wxVkey=1
}
hSX.wxXCkey=1
_(r,cRX)
var oTX=_mz(z,'page-loading',['networkAwait',6,'networkFailed',1],[],e,s,gg)
_(r,oTX)
var cUX=_n('view')
_rz(z,cUX,'class',8,e,s,gg)
var oVX=_n('view')
_rz(z,oVX,'class',9,e,s,gg)
var aXX=_n('authors')
_rz(z,aXX,'list',10,e,s,gg)
_(oVX,aXX)
var lWX=_v()
_(oVX,lWX)
if(_oz(z,11,e,s,gg)){lWX.wxVkey=1
}
lWX.wxXCkey=1
_(cUX,oVX)
var tYX=_n('view')
_rz(z,tYX,'class',12,e,s,gg)
var b1X=_n('previous')
_rz(z,b1X,'list',13,e,s,gg)
_(tYX,b1X)
var eZX=_v()
_(tYX,eZX)
if(_oz(z,14,e,s,gg)){eZX.wxVkey=1
var o2X=_mz(z,'app-load-more',['endText',15,'loadEnd',1],[],e,s,gg)
_(eZX,o2X)
}
eZX.wxXCkey=1
eZX.wxXCkey=3
_(cUX,tYX)
_(r,cUX)
var x3X=_mz(z,'app-guide-resubscribe',['id',17,'zIndex',1],[],e,s,gg)
_(r,x3X)
var o4X=_n('app-privacy-setting')
_rz(z,o4X,'id',19,e,s,gg)
_(r,o4X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/video-column/index.wxml'] = [$gwx10_XC_86, './tool-package/pages/video-column/index.wxml'];else __wxAppCode__['tool-package/pages/video-column/index.wxml'] = $gwx10_XC_86( './tool-package/pages/video-column/index.wxml' );
	;__wxRoute = "tool-package/pages/video-column/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/video-column/index.js";define("tool-package/pages/video-column/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=l(require("../../../utils/util")),o=l(require("../../../requests/request.js")),i=l(require("../../../utils/debounce.js")),s=require("../../../service/handleVideoPlay.js"),c=l(require("../../../service/subscribe.js")),u=l(require("../../../utils/dayjs"));function l(e){return e&&e.__esModule?e:{default:e}}var d=getApp().globalData.windowWidth;Page({data:{navData:{background:"transparent",theme:"white"},networkAwait:!0,networkFailed:!1,showNavInfo:!1,categoryId:"",columnInfos:null,duration:"",publish_time:"",videoData:null,isSubscribe:0,pageIndex:1,pageSize:20,videoList:[],pageLoading:!1,pageEnd:!1,total:0},onLoad:function(e){var t=this;this.setData({categoryId:e.categoryid||0},(function(){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_original_original_video_column_pv",r({},e)),e.categoryid?(t.getData(),t.getVideoList(),t.getVideoTotal(),t.getSubscribeStatus()):t.setData({pageEnd:!0,networkAwait:!1,pageLoading:!1,networkFailed:!0})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getVideoList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"".concat(this.data.columnInfos.title),desc:"",path:"/tool-package/pages/video-column/index?categoryid=".concat(this.data.categoryId)})},onPageScroll:function(e){var t=e.scrollTop;t>20&&this.setData({"navData.background":"#FFFFFF","navData.theme":"black"}),t<=20&&this.setData({"navData.background":"transparent","navData.theme":"#ffffff"}),t>332*d/750?this.setData({showNavInfo:!0}):this.setData({showNavInfo:!1})},getData:function(){var e=this;return a(t().mark((function a(){var n,i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,n.parentId,n.levelId,i=n.categoryId,t.prev=1,t.next=4,o.default.getNewsColumnInfos({data:{_appid:"light_api",categoryId:i}});case 4:if(0===(s=t.sent).returncode&&s.result&&0!==s.result.length){t.next=7;break}throw s;case 7:c=s.result[0],e.setData({columnInfos:r(r({},s.result[0]),{},{picUrl2:c.picUrl2.replace("/autohomecar__","/750x0_autohomecar__")}),networkAwait:!1}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0),e.setData({pageEnd:!0,networkAwait:!1,pageLoading:!1,networkFailed:!0});case 15:case"end":return t.stop()}}),a,null,[[1,11]])})))()},getSubscribeStatus:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.categoryId,t.prev=1,t.next=4,c.default.status(33,r,-1);case 4:n=t.sent,e.setData({isSubscribe:n}),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:return t.prev=10,e.setData({scoreForNextSubscribeLoad:!0}),t.finish(10);case 13:case"end":return t.stop()}}),a,null,[[1,8,10,13]])})))()},getVideoList:function(){var r=this;return a(t().mark((function a(){var i,s,c,l,d,p,g,f,h,v,b,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=r.data,s=i.categoryId,c=i.pageIndex,l=i.pageSize,d=i.videoList,p=i.pageLoading,!i.pageEnd&&!p){t.next=3;break}return t.abrupt("return");case 3:return r.setData({pageLoading:!0}),t.prev=4,t.next=7,o.default.getNewsColumnVideos({data:{_appid:"light_api",category_id:s,page_num:c,page_size:l}});case 7:if(!(g=t.sent).returncode&&g.result&&g.result.items){t.next=10;break}throw g;case 10:f=g.result,h=f.items,v=f.has_more,b=h.map((function(e){return e.img=e.img_url.replace("160x90_0_autohomecar__","640x0_0_autohomecar__"),e})),1===c&&(r.getVideoInfos(h[0].biz_id),r.setData({duration:h[0].duration?n.default.secondToDate(h[0].duration):"",publish_time:h[0].publish_time?(0,u.default)(h[0].publish_time).format("YYYY-MM-DD HH:mm"):""})),_=[].concat(e(d),e(b)),r.setData({pageIndex:v?c+1:c,videoList:_,pageEnd:!v,pageLoading:!1}),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(4),console.error(t.t0),r.setData({pageEnd:!0,pageLoading:!1});case 21:case"end":return t.stop()}}),a,null,[[4,17]])})))()},getVideoTotal:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.categoryId,t.prev=1,t.next=4,o.default.getNewsColumnVideosTotal({data:{_appid:"light_api",category_id:r,page_num:0,page_size:0}});case 4:if(!(n=t.sent).returncode&&n.result&&n.result.total){t.next=7;break}throw n;case 7:e.setData({total:n.result.total}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(1),console.error(t.t0);case 13:case"end":return t.stop()}}),a,null,[[1,10]])})))()},getVideoInfos:function(e){var r=this;return a(t().mark((function n(){var i,c,u,l,d,p,g,f;return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,n.next=3,o.default.getVideoDetail({data:{videotype:0,videoid:e}});case 3:if(!(i=n.sent).returncode&&i.result){n.next=6;break}throw i;case 6:c=i.result,u=c.title,l=c.description,d=c.poster,p=c.outVideoList,g=l||"";try{g=(g=g.replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;|\r|\n)/gi,"")).replace(/(&hellip;)/gi,"...")}catch(e){}f=d.replace("/160x90_0_autohomecar__","/750x422_0_autohomecar__"),r.setData({contentDesc:g,articleTitle:u,videoData:{playing:!1,cover:f,copies:p}},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,s.handleVideoPlay)();case 2:e.sent&&r.playClick();case 4:case"end":return e.stop()}}),e)})))),n.next=16;break;case 13:n.prev=13,n.t0=n.catch(0),console.error(n.t0);case 16:case"end":return n.stop()}}),n,null,[[0,13]])})))()},playClick:(0,i.default)((function(e){this._playClick()})),_playClick:function(){var e=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.videoContext){t.next=3;break}return e.videoContext.play(),t.abrupt("return");case 3:return t.next=5,(0,s.handleVideoPlay)();case 5:t.sent?(e.setData({"videoData.playing":!0}),e.videoContext=wx.createVideoContext("video")):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(t){t.confirm&&(e.videoContext=wx.createVideoContext("video"),e.setData({"videoData.playing":!0}),e._playClick(),(0,s.setPlayStatus)()),t.cancel&&e.setData({"videoData.playing":!1})}});case 7:case"end":return t.stop()}}),a)})))()},subscribeTap:(0,i.default)(a(t().mark((function e(){var a,r,n,o,i=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,r=a.isSubscribe,n=a.categoryId,!r){e.next=6;break}return console.log("已经订阅了"),o=this,wx.showModal({title:"提示",content:"确定要取消订阅吗",success:function(e){e.confirm?(o.setData({isSubscribe:0}),c.default.cancle(r)):e.cancel&&console.log("用户点击取消")}}),e.abrupt("return");case 6:getApp().AH_STAT.Event.stat("evt","click","auto_inte_video_column_click",{typeid:n}),"b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",c.default.subscribeClick("b-APXi0G2Adq11mQBc59ShWc9VHq9dR-HmCdxFNyGpw",(function(){c.default.action(33,n,-1).then((function(e){i.setData({isSubscribe:e})}))}));case 9:case"end":return e.stop()}}),e,this)}))),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/video-column/index.js'});require("tool-package/pages/video-column/index.js");