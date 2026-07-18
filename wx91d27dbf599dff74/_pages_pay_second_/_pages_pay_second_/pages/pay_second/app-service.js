var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/address/address',{"navigationBarTitleText":"收货地址","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/components/done-ad/done-ad',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/components/done-buyfirst-toast/done-toast',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/components/done-common/done-common',{"component":true,"usingComponents":{"wxss-pop":"../wxss-pop/wxss-pop"}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/components/done-orderreward-toast/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/components/wxss-pop/wxss-pop',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/done/done',{"navigationBarTitleText":"购买完成","navigationStyle":"custom","usingComponents":{"recommend":"/pages/taro/components/jd-recommend/index","nav-bar":"/components/nav-bar/nav-bar","add-jdxcx":"/pages/common-components/add-jdxcx/add-jdxcx","little-horn":"/pages/common-components/little-horn/little-horn","done-ad":"./components/done-ad/done-ad","done-common":"./components/done-common/done-common","done-buyfirst-toast":"./components/done-buyfirst-toast/done-toast","done-orderreward-toast":"./components/done-orderreward-toast/index"},"componentPlaceholder":{"recommend":"view","little-horn":"view","add-jdxcx":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/pay_second/payGift/index',{"navigationBarTitleText":"京东礼包","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/pay_second/done/done",["common/toast/toast","pages/pay_second/components/modal/modal"]);__wxCodeSpace__.addTemplateDependencies("pages/pay_second/payGift/index",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21 || [];
function gz$gwx21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_1)return __WXML_GLOBAL__.ops_cached.$gwx21_1
__WXML_GLOBAL__.ops_cached.$gwx21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal'])
Z([[2,'||'],[[7],[3,'title']],[[7],[3,'content']]])
Z([3,'pay-modal_content'])
Z([[2,'||'],[[7],[3,'title']],[[7],[3,'showCloseIcon']]])
Z([[2,'||'],[[7],[3,'showCancel']],[[7],[3,'showCloseIcon']]])
Z([[7],[3,'content']])
Z([[2,'=='],[[7],[3,'type']],[1,'error']])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_1);return __WXML_GLOBAL__.ops_cached.$gwx21_1
}
__WXML_GLOBAL__.ops_set.$gwx21=z;
__WXML_GLOBAL__.ops_init.$gwx21=true;
var nv_require=function(){var nnm={"m_./pages/pay_second/components/modal/modal.wxml:preHandle":np_0,"m_./pages/pay_second/done/components/done-ad/done-ad.wxml:preHandle":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/pay_second/components/modal/modal.wxml']={};
f_['./pages/pay_second/components/modal/modal.wxml']['preHandle'] =nv_require("m_./pages/pay_second/components/modal/modal.wxml:preHandle");
function np_0(){var nv_module={nv_exports:{}};var nv_formatePrice = (function (nv_price){return(nv_parseFloat(nv_price / 100).nv_toFixed(2))});var nv_priceToFixed = (function (nv_price){return(nv_parseFloat(nv_price).nv_toFixed(2))});nv_module.nv_exports = ({nv_formatePrice:nv_formatePrice,nv_priceToFixed:nv_priceToFixed,});return nv_module.nv_exports;}

f_['./pages/pay_second/done/components/done-ad/done-ad.wxml']={};
f_['./pages/pay_second/done/components/done-ad/done-ad.wxml']['preHandle'] =nv_require("m_./pages/pay_second/done/components/done-ad/done-ad.wxml:preHandle");
function np_1(){var nv_module={nv_exports:{}};var nv_formatePrice = (function (nv_price){return(nv_parseFloat(nv_price / 100).nv_toFixed(2))});nv_module.nv_exports = ({nv_formatePrice:nv_formatePrice,});return nv_module.nv_exports;}

var x=['./pages/pay_second/components/modal/modal.wxml'];d_[x[0]]={}
d_[x[0]]["modal"]=function(e,s,r,gg){
var z=gz$gwx21_1()
var b=x[0]+':modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pay_second/components/modal/modal.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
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
var z=gz$gwx21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/components/modal/modal.wxml'] = [$gwx21, './pages/pay_second/components/modal/modal.wxml'];else __wxAppCode__['pages/pay_second/components/modal/modal.wxml'] = $gwx21( './pages/pay_second/components/modal/modal.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/base-methods.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,o){return(0,e.getProperty)("currentTarget.dataset"+(o?"."+o:""),t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.eventMethods=exports.getdataset=exports.getProperty=void 0;var e=require("./utils"),o={_:function(t){if("function"==typeof this.onComEvent){var o=(0,e.getProperty)("detail",t)||{};o.type=o.type||"",this.onComEvent(t,o)}else"function"==typeof this.emitByEvent&&this.emitByEvent(t)},emitByEvent:function(e){var o=t(e)||{},i=e.detail||{},n=o.action,r=o;i.type&&"options"in i&&(n=i.type,r=i.options),this.emit(n,r)},emit:function(t,e){if("function"==typeof this.triggerEvent){var o="function"==typeof this.syncState&&this.syncState(t,e)||{};this.triggerEvent("event",{type:t,options:e,state:o})}}};exports.getProperty=e.getProperty,exports.getdataset=t,exports.eventMethods=o;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/base-methods.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/base-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.basePayPage=void 0;var e=require("../../../bases/page"),t=require("./base-methods"),a=require("./function-track");exports.basePayPage=function(r,o){r=r||{},(o=o||{}).ftPageName&&o.ftModuleName&&(0,a.createHook)(r,o.ftPageName,o.ftModuleName,o.ftIgnoreFun),r.get=t.getProperty,r.getdataset=t.getdataset,r._=t.eventMethods._,new e.JDPage(r)};
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/base-page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/function-track.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return!!e&&("object"===(void 0===e?"undefined":l(e))||"function"==typeof e)&&"function"==typeof e.then}function i(e,i,t){var n={bizid:1745,operation:e,result:i,message:t||"",traceid:""};m.umpBiz(n)}function t(){return(((0,g.getCustomGlobalConfig)()||{}).functionTrack||{}).config||{}}function n(e,t,n){return"ok"!=k?Promise.resolve({code:1,msg:""}):new Promise(function(o,r){try{z[n||"writeFile"]({filePath:b+e,data:t,success:function(e){P=0,o({code:0,msg:""})},fail:function(e){++P>5&&(k="err"),i(h,1,e.errMsg),o({code:2,msg:e.errMsg||""})}})}catch(e){++P>5&&(k="err"),i(h,2,e.name+":"+e.message),o({code:3,msg:""})}})}function o(e){return new Promise(function(t,n){try{z.readFile({filePath:b+e,encoding:"utf-8",success:function(e){i(y,0),t(e.data||"")},fail:function(e){i(y,1,e.errMsg),t("")}})}catch(e){i(y,2,e.name+":"+e.message),t("")}})}function r(){try{w={},z.readdir({dirPath:b,success:function(e){(e.files||[]).forEach(function(e){z.unlink({filePath:b+e,success:function(e){},fail:function(e){}})})},fail:function(e){}})}catch(e){}}function f(e,t,n){wx.uploadFile({url:n,filePath:b+t,name:"file",formData:{fileName:t,wid:(0,d.getCookie)("wid")||""},success:function(n){200==n.statusCode&&"0"===n.data?(i(v,0,t),w[e]={},z.unlink({filePath:b+t,success:function(e){},fail:function(e){}})):i(v,1,t)},fail:function(e){i(v,2,t)}})}function c(e,i){try{z.readdir({dirPath:b,success:function(t){(t.files||[]).forEach(function(t){for(var n=0;n<e.length;n++){var o=e[n];if(0==t.indexOf(o+"_")){f(o,t,i);break}}})},fail:function(e){}})}catch(e){}}function a(e,t){w[e]=w[e]||{};var o=w[e];o.idx=o.idx||0,o.size=o.size||0,o.totalSize=o.totalSize||0;var f=(0,d.getCookie)("visitkey")||"";t="visitkey="+f+"&t="+ +new Date+_+t,t+=x;var c=e+"_"+o.idx,a=0==o.size?"writeFile":"appendFile";n(c,t,a).then(function(e){if(0==e.code){o.size+=t.length,o.totalSize+=t.length,o.upadte=+new Date,"writeFile"==a&&i(h,3,JSON.stringify(w).replace(/,/g,"，")),o.size>204800&&(o.idx++,o.size=0);var f=0;for(var c in w)f+=w[c].totalSize||0;f>5242880&&(i(h,4,JSON.stringify(w).replace(/,/g,"，")),w={}),n("info",JSON.stringify(w))}else"appendFile"==a&&-1!=e.msg.indexOf("fail no such file or directory")?(o.idx=0,o.size=0,o.totalSize=0):-1!=e.msg.indexOf("fail the maximum size of the file storage limit is exceede")&&r()})}function s(i,n,o,r){if("1"==t().isSaveLog&&"err"!=k){var f="";if("s"==n?f=r.length>0?r:"":"e"==n&&(f=e(r)?"Promise":"function"==typeof r?"function":void 0===r?"":r),f)try{f=JSON.stringify(f)}catch(e){f="JSON.stringify err"}clearTimeout(M[i]);var c="i="+n+"&f="+o+"&p="+f,s=c.length;s>10240&&(c=c.substr(0,10240)+"..."+s+"..."),O[i]=O[i]||[],j[i]=j[i]||0,O[i].push(c),j[i]+=c.length+S.length,j[i]>204800?(a(i,O[i].join(S)),O[i]=[],j[i]=0):M[i]=setTimeout(function(){a(i,O[i].join(S)),O[i]=[],j[i]=0},1e3)}}function u(e,i,n,o){if(i&&n&&"1"==t().isHook&&"object"==(void 0===e?"undefined":l(e))){o=o||[];for(var r in e)!function(t){if("function"==typeof e[t]){var r=e[t];-1==o.indexOf(t)&&(e[t]=function(){for(var e=[n,t],o=arguments.length,f=Array(o),c=0;c<o;c++)f[c]=arguments[c];s(i,"s",e.join("_"),f);var a=r.apply(this,f);return s(i,"e",e.join("_"),a),a})}else"object"==l(e[t])&&u(e[t],i,n,o)}(r)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.createHook=void 0;var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},d=require("../../../common/cookie-v2/cookie.js"),g=require("../../../common/global_config"),m=function(e){if(e&&e.__esModule)return e;var i={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(i[t]=e[t]);return i.default=e,i}(require("../../../common/fe_report/usability.js")),p=1,y=2,h=3,v=4,x="_|ft_1|_",_="_|ft_2|_",S="_|ft_3|_",b=wx&&wx.env&&wx.env.USER_DATA_PATH+"/jxftdata/",k="",w={},P=0,z=wx&&"function"==typeof wx.getFileSystemManager&&wx.getFileSystemManager();new Promise(function(e,t){try{z.mkdir({dirPath:b,recursive:!0,success:function(t){i(p,0),e("ok")},fail:function(t){-1!=t.errMsg.indexOf("file already exists")?(i(p,1,t.errMsg),e("ok")):(i(p,2,t.errMsg),e("err"))}})}catch(t){i(p,3,t.name+":"+t.message),e("err")}}).then(function(e){"ok"==(k=e)&&o("info").then(function(e){if(e)try{w=JSON.parse(e)}catch(e){w={}}else w={}})}),getApp&&getApp().event.on("global_config_update",function(){var e=t().uploadLog;try{e=JSON.parse(e||"{}")}catch(i){e={}}1!=e.delete?e.server&&e.pages&&e.pages.length>0&&c(e.pages,e.server):r()});var O={},j={},M={};exports.createHook=u;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/function-track.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/inforeport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r,o){try{o=o||{},o=Object.entries(o).reduce(function(r,t){var o=e(t,2),n=o[0],i=o[1];return r.concat(n+"="+i)},[]).join("&"),t.umpBiz({bizid:619,operation:119,result:r,message:o})}catch(r){console.error(r)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportOrderType=exports.report=void 0;var e=function(){function r(r,e){var t=[],o=!0,n=!1,i=void 0;try{for(var u,a=r[Symbol.iterator]();!(o=(u=a.next()).done)&&(t.push(u.value),!e||t.length!==e);o=!0);}catch(r){n=!0,i=r}finally{try{!o&&a.return&&a.return()}finally{if(n)throw i}}return t}return function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return r(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t=function(r){if(r&&r.__esModule)return r;var e={};if(null!=r)for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t]);return e.default=r,e}(require("../../../common/fe_report/usability.js"));exports.report=r,exports.reportOrderType=function(e){r(5,e=e||{})};
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/inforeport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/pay_request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments[1],c=arguments[2],u=arguments[3],d={};return d.url=e,App.traceId&&(i.traceid=App.traceId),d.data=i,new Promise(function(s,a){var f=function(e,r){c&&c.success&&c.success(e,r),s(e)},v=function(e,r){c&&c.fail&&c.fail(e,r),a(e)};r.request.get(d).then(function(r){var d=r.body,s=7770;void 0!==d.errId?s=d.errId:void 0!==d.errCode?s=d.errCode:void 0!==d.errcode?s=d.errcode:void 0!==d.errno?s=d.errno:void 0!==d.retcode?s=d.retcode:void 0!==d.ret?s=d.ret:void 0!==d.iRet&&(s=d.iRet),0==s?f(d,i):u||s!=n?f(d,i):t.doLogin().then(function(){o(e,i,c,!0).then(function(){return f(d,i)}).catch(function(e){return v(e,i)})},function(e){f(d,i)})},function(e){e.errId=e.code,e.errMsg=e.message,v(e,i)})})}var n=(e=e||{}).noLoginId||"13";return o}Object.defineProperty(exports,"__esModule",{value:!0}),exports.createRequest=exports.get=void 0;var r=require("../../../common/request/request.js"),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../common/login/login.js")),o=e();exports.get=o,exports.createRequest=e;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/pay_request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setDebug=exports.addPtag=exports.addPtagExposure=exports.setExtraInfo=void 0;var t=require("../../../api/Ptag/report_manager"),a=require("../../../api/Ptag/Ptag_utils.js");App.payExtraInfo=App.payExtraInfo||{};var e=!1;exports.setExtraInfo=function(t,a){App.payExtraInfo[t]=a},exports.addPtagExposure=function(a){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};a&&(t.ReportManager.addPtagExposure(a,Object.assign({},App.payExtraInfo,o)),e&&console.log("结算上报-曝光: ",a,o))},exports.addPtag=function(t){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t&&(a.PtagUtils.addPtag(t,Object.assign({},App.payExtraInfo,o)),e&&console.log("结算上报-点击: ",t,o))},exports.setDebug=function(t){e=t};
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r){return Object.prototype.toString.call(r).slice(8,-1).toLowerCase()}function e(r){var e=(r=r||"").split("?")[1]||"";return(0,s.querystringToObj)(e)}function t(r,e){if("function"==typeof(r=r||{})[e]){for(var t,n=arguments.length,o=Array(n>2?n-2:0),i=2;i<n;i++)o[i-2]=arguments[i];return(t=r)[e].apply(t,o)}}function n(e,n){function o(e){var i=void 0;if(Array.isArray(e)){i=[];for(var a=e.length;a--;)i[a]=o(e[a]);return i}if("object"==r(e)){i={};for(var u in e)i[u]=o(e[u]);return i}var s=t(n,"beforeUnHandleValue",e)||{};return s.hook?o(s.value):e}return n=n||{},o(e)}function o(){for(var r=arguments.length,e=Array(r),t=0;t<r;t++)e[t]=arguments[t];var n=e[0];return"string"==typeof n&&(e[0]=n.replace(/-/g,"/")),new(Function.prototype.bind.apply(Date,[null].concat(e)))}function i(r,e){for(var t="",n=0;n<e;n++)t+=r;return t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.newDate=exports.isInTimeSpan=exports.computedObject=exports.getUrlParams=exports.remainTime=exports.formatPrice=exports.cssObj2style=exports.getProperty=exports.dynamicWxml=void 0;var a=function(){function r(r,e){var t=[],n=!0,o=!1,i=void 0;try{for(var a,u=r[Symbol.iterator]();!(n=(a=u.next()).done)&&(t.push(a.value),!e||t.length!==e);n=!0);}catch(r){o=!0,i=r}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return t}return function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return r(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.formatInt=function(r,e){var t=Math.floor(r)+"",n=e-t.length;return n>=0?i("0",n)+t:t},exports.matchRegFun=function(r,e){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],n=[],o=0,i=e.exec(r);if(null==i)return n.push({desc:r}),n;for(;null!==i;)o<i.index&&n.push({desc:r.slice(o,i.index)}),i[2]&&n.push({cls:-1!=t.indexOf(i[1])?i[1]:"",desc:i[2]}),o=e.lastIndex,i=e.exec(r);return o<r.length&&n.push({desc:r.slice(o)}),n};var u=require("../../../common/fe_helper"),s=require("@base/url");exports.dynamicWxml=function(r){r=r||"";for(var t=/\{\s*(\S+)\s?(.+?)?\/\s*\}/g,n=/(\S*?)=(\S*)/g,o=[],i=void 0,u=0;i=t.exec(r);){var s=i.slice(1),c=a(s,2),l=c[0],f=c[1];i.index!=u&&o.push({tagName:"text",content:r.slice(u,i.index)}),f=f||"";for(var p={},v=void 0;v=n.exec(f);){var x=v[1],d=v[2];if(x){var m=d[0];m==d[d.length-1]&&["'",'"'].includes(m)&&(d=d.slice(1,d.length-1)),p[x]=d}}var g={tagName:l,params:p};p.src&&(g.srcParmas=e(p.src)),o.push(g),u=t.lastIndex}return u!=r.length&&o.push({tagName:"text",content:r.slice(u,r.length)}),o},exports.getProperty=function(e,t){var n="string"==typeof e?e.split("."):[];return"object"===r(t)?n.reduce(function(e,t){return"object"===r(e)?e[t]:null},t):null},exports.cssObj2style=function(r){r=r||{};var e=[];for(var t in r){var n=r[t];t&&n&&("backgroundImage"==t&&(n=n.startsWith("url")?n:"url("+n+")"),t=(t||"").replace(/[A-Z]/g,function(r){return"-"+r.toLowerCase()}),e.push(t+": "+n))}return e.join(";")},exports.formatPrice=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return parseFloat(r/100||0).toFixed(2)},exports.remainTime=function(r){var e=r,t=function(r){return(1*r<10?"0":"")+r},n=r%60;r=(r-n)/60,n=t(n);var o=r%60;return r=(r-o)/60,o=t(o),{hour:r>99&&"99+"||r<0&&"00"||t(r),min:o,sec:n,limit:e}},exports.getUrlParams=e,exports.computedObject=function(r){return n(r,{beforeUnHandleValue:function(r){if("function"==typeof r)return{hook:!0,value:r()||null}}})},exports.isInTimeSpan=function(r){var e=r.startTime,t=r.endTime,n=(0,u.getServerTime)();return!(!e||+o(e)>n||!t||+o(t)<n)},exports.newDate=o;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/done/ptags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ptagTools=exports.PtagConstants=void 0;var _=function(_){if(_&&_.__esModule)return _;var A={};if(null!=_)for(var E in _)Object.prototype.hasOwnProperty.call(_,E)&&(A[E]=_[E]);return A.default=_,A}(require("../common/report")),A={WAIT_CASHBACK_DIALOG_EXP:"7039.7.100",WAIT_CASHBACK_DIALOG_CLOSE:"7039.7.101",WAIT_CASHBACK_DIALOG_CASHBACK_EXP:"7039.7.102",WAIT_CASHBACK_DIALOG_CASHBACK_CLICK:"7039.7.106",WAIT_CASHBACK_FAIL_DIALOG_EXP:"7039.7.103",WAIT_CASHBACK_FAIL_DIALOG_CLOSE:"7039.7.104",WAIT_CASHBACK_FAIL_DIALOG_CHECK:"7039.7.105",WAIT_CASHBACK_BANNER_EXP:"7039.7.107",WAIT_CASHBACK_DIALOG_CLICK:"7039.7.108",GIFTS_EXP:"7039.7.85",GIFTS_CLICK:"7039.7.86",PAGE_EXPOSURE:"7039.7.21",PAUY_DONE_CHECK_ORDER_BUTTON_CLICK:"7039.7.15",PAUY_DONE_BACK_INDEX_BUTTON_CLICK:"7039.7.17",PAUY_DONE_BANNER_EXPOSURE:"17078.83.2",PAUY_DONE_BANNER_CLICK:"138599.1.22",PAUY_DONE_BANNER_POP_EXPOSURE:"17078.97.1",PAUY_DONE_BANNER_POP_CLICK:"138599.1.24",WXSYS_DONE_BANNER_EXPOSURE:"7419.9.18",WXSYS_DONE_BANNER_CLICK:"7419.9.19",WXSYS_DONE_POP_BANNER_EXPOSURE:"7419.9.22",WXSYS_DONE_POP_BANNER_CLICK:"7419.9.23",WXSYS_DONE_POP_CLOSE_CLICK:"7419.9.24",PAUY_DONE_MIANDAN_EXPOSURE:"7419.9.20",PAUY_DONE_MIANDAN_CLICK:"7419.9.21",PAUY_DONE_TRAIN_CHECK_ORDER_BUTTON_CLICK:"7584.1.1",PAUY_DONE_TRAIN_BUY_TICKET_BUTTON_CLICK:"7584.1.2",PAUY_DONE_TRAIN_BACK_INDEX_BUTTON_CLICK:"7584.1.3",PAUY_DONE_CNXH_CLICK:"7419.9.5",PAUY_DONE_CNXH_EXPOSURE:"7419.9.15",PAUY_DONE_DEAL_CLICK:"7495.4.1",PAUY_DONE_LOOK_AROUND_CLICK:"7495.4.2",PAUY_DONE_STORE_CLICK:"7495.4.3",PAUY_DONE_HOT_PRODUCT_CLICK:"7495.4.4",PAUY_DONE_STORE_EXPOSURE:"7495.5.1",PAUY_DONE_HOT_PRODUCT_EXPOSURE:"7495.5.2",PAUY_DONE_SHOP_GIFT_EXPOSURE:"7515.4.2",PAUY_DONE_SHOP_GIFT_CLICK:"7515.4.1",FANXIAN_BANNER_EXPOSURE:"7039.7.28",FANXIAN_BANNER_TAP:"7039.7.29",IDCARD_UPLOAD_EXPOSURE:"7039.7.30",IDCARD_UPLOAD_TAP:"7039.7.31",JX_DOWNLOAD_CLICK:"7495.2.35",JX_DOWNLOAD_EXP:"7495.2.34",JX_CASHBACK_AUTO_JUMP:"7039.7.81",RESOURCE_STATE_EXPOSURE:"7419.18.1",RESOURCE_STATE_GROUP_EXPOSURE:"7419.18.2",RESOURCE_STATE_GROUP_CLICK:"7419.18.3",GO_ORDER_EXPOSURE:"7650.1.1",CASH_BACK_CURTAIN_EXPOSURE:"7650.1.3",CASH_BACK_CURTAIN_TAP:"7650.1.4",CASH_BACK_CURTAIN_CLOSE:"7650.1.5",CASH_BACK_BUTTON_EXPOSURE:"7039.7.83",CASH_BACK_BUTTON_TAP:"7039.7.84",GUESS_YOU_LIKE_EXPOSURE:"7039.7.87",GUESS_YOU_LIKE_TAP:"7039.7.87",REWARD_IDENT_CLICK:"7419.9.50",REWARD_IDENT_EXPOSURE:"7419.9.51",ORDER_REWARD_BTN_CLICK:"7419.9.55",ORDER_REWARD_CLOSE_CLICK:"7419.9.56",ORDER_REWARD_EXPOSURE:"7419.9.57"},E={reportLaXiaZai:function(A,E){if("laXiaZai"==(A=A||{}).type){var C=A.content||{},O=void 0,N=void 0;"203"==C.source?(O="7039.7.55",N="7039.7.56"):"204"==C.source?(O="7039.7.57",N="7039.7.58"):"205"==C.source&&(O="7039.7.59",N="7039.7.60"),"click"==E?N&&_.addPtag(N):O&&_.addPtagExposure(O)}}};exports.PtagConstants=A,exports.ptagTools=E;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/done/ptags.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/payGift/checkSetting.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return new Promise(function(e,n){wx.showModal({title:"温馨提示",content:"授权访问，可以更好地为您服务哦~",showCancel:!0,align:"left",cancelText:"取消",confirmText:"授权",cancelColor:"#333",confirmColor:"#FF724F",success:function(t){t.confirm?e():n({errMsg:"cancel"})},fail:function(){n({errMsg:"wx.showModal fail"})}})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkSetting=void 0;var n=function(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}(require("../../../common/login/login.js"));exports.checkSetting=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"scope.userInfo";return new Promise(function(o,i){wx.getSetting({success:function(r){r.authSetting[t]?o():e().then(function(){wx.openSetting({success:function(e){e.authSetting[t]?"scope.userInfo"===t?n.getLoginPromise(!0).then(function(){o()}).catch(function(e){i({errCode:e,errMsg:"login fail"})}):o():i({errMsg:"refused"})},fail:function(){i({errMsg:"wx.openSetting fail"})}})}).catch(function(e){i(e)})},fail:function(){i({errMsg:"wx.getSetting fail"})}})})};
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/payGift/checkSetting.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/proxies/biz/done.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.builder=exports.tools=exports.bizDoneTools=void 0;var e=function(){function e(e,t){var o=[],n=!0,r=!1,i=void 0;try{for(var a,s=e[Symbol.iterator]();!(n=(a=s.next()).done)&&(o.push(a.value),!t||o.length!==t);n=!0);}catch(e){r=!0,i=e}finally{try{!n&&s.return&&s.return()}finally{if(r)throw i}}return o}return function(t,o){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t=require("@base/url"),o=require("../../common/utils"),n=function(e){return(0,t.forceHttps)((0,t.getImgUrl)(e))},r={setBackMoneyObjByDone:function(e){var t=(e=e||{}).cashBackInfo||{},o=e.cashback||{};return r.setBackMoneyObj(t,o.userType)},setBackMoneyObj:function(e,t){if(!(e&&e.contentList&&e.contentList.length))return null;var n=1*e.status,r=-1!=[1,2].indexOf(1*t),i={type:1,link:e.link,btnText:e.btnText},a=/\{\{([a-z_]*)#([\s\S]*?[^}])\}\}/g,s=["stress_amount","amount","lefttime","red","orange","weight"];i.backData=(0,o.matchRegFun)(e.contentList[0],a,s),e.contentList[1]&&(i[10==n?"noBackData":"midData"]=(0,o.matchRegFun)(e.contentList[1],a,s)),i.backCls=r||10==n?"back_money acount":"back_money",i.iconCls=-1!=[1,2].indexOf(n)?"close":r?"info":"open";var c=e.extraInfo||{};return i.noticeTip=c.noticeTip,i.backData?i:null},getOverOrderFree:function(e){return e.overOrderFree||{}}},i={tools:{removePriceZero:function(t){var o=String(parseFloat(t/100||0).toFixed(2)).split("."),n=e(o,2),r=n[0],i=n[1],a=[r=r||""];return(i=(i=i||"").replace(/0*$/,""))&&a.push(i),a.join(".")},isFreeCoupon:function(e){var t=(e=e||{}).content||{};return"1"==t.freeCoupon||"2"==t.freeCoupon},buildGifts:function(e){var t=((e=e||{}).dealstate||{}).active||{},o={};return o.list=t.orderGiftList||[],o},buildTitles:function(e){var t=[];return(((e=e||{}).dealstate||{}).titles||[]).forEach(function(e){var n=(0,o.dynamicWxml)(e);n.length&&t.push(n)}),t},buildCurtains:function(e){var t=((e=e||{}).dealstate||{}).active||{},n={};n.list=[];var r={cashback:"https://img12.360buyimg.com/img/s490x566_jfs/t1/111860/11/7622/84645/5ec4ceacE4c6f658f/f526195f05540c16.png"};return(t.curtainList||[]).forEach(function(e){if(e&&e.type){e.bgi=r[e.type]||"https://img12.360buyimg.com/img/s490x586_jfs/t1/102211/37/19488/69729/5e9d1897Ecaa14ed2/d8f52fd5acd5bb16.png",n.list.push(e);var t=e.money||0;e.moneyStr=(0,o.formatPrice)(t),"cashback"==e.type&&(e.moneyStr=i.tools.removePriceZero(t))}}),n},buildCashback:function(e){var t=(e=e||{}).userType,o=(e.dealstate||{}).cashback||{},n=o.haveAmount||0,r=o.firstOrderAmount||"0",a=i.tools.removePriceZero(n),s=i.tools.removePriceZero(o.hasAmount||0),c=i.tools.removePriceZero(r),u=o.beginTime,l=o.endTime;return o.userType=t,o.leftTimeTick=o.leftTime,o.cashbackEndTime=l,o.show=n>0&&o.leftTime>0&&l>u,o.showAllCash=o.hasAmount>0&&0==o.haveAmount,o.isShowPinCashback=(1==t||2==t)&&o.show,o.isShowTimeTick=o.show,o.cashbackAmount={haveAmount:a,firstOrderAmount:c,first:a.split(".")[0]||"",rest:a.split(".")[1]||"",extraCashbackTitle:o.extraCashbackTitle},o.showAllCash&&(o.cashbackAmount.first=s.split(".")[0]||"",o.cashbackAmount.rest=s.split(".")[1]||""),o},buildDoneConfig:function(e){return(e=e||{}).bg_banner&&(e.bg_banner=n(e.bg_banner)),e.gift_bg_banner&&(e.gift_bg_banner=n(e.gift_bg_banner)),e},updateByDoneConfig:function(e,t){e=e||{},t=t||{};var r=(e.gifts||{}).list||[],i=(e.curtains||{}).list||[],a=t.giftCouponDialogList||[],s=t.curtainListConfig||[],c=a.reduce(function(e,t){return t.giftFlag&&(e[t.giftFlag]=t),e},{}),u=s.reduce(function(e,t){return t.flag&&(e[t.flag]=t),e},{});i.forEach(function(e){var t=u[(e=e||{}).type]||{};e.config=t}),r.forEach(function(e){var r=(e=e||{}).content||{},i=c[e.type]||{};r.couponDialog=i,["baitiao"].includes(e.type)||(i.couponDialogBgi=t.couponDialogBgi||"https://img12.360buyimg.com/img/s562x578_jfs/t1/122581/16/4819/349383/5ee717fbEf28ea9b0/ec5cfe91733bbbc4.png",i.couponDialogUseBgi=t.couponDialogUseBgi||"https://img12.360buyimg.com/img/s300x70_jfs/t1/114828/40/9898/15308/5ee19fa4E27259d5a/07d852268a0e4c27.png"),i.couponDialogCouponBgi=t.couponDialogCouponBgi||"https://img12.360buyimg.com/img/s460x161_jfs/t1/137818/31/407/54468/5ee19fa4E6bcdd282/2481f00b96e6b2a1.png";var a={backgroundImage:i.couponDialogBgi};i.bgi&&(a.backgroundImage=n(i.bgi)),i.couponModalPopStyle=(0,o.cssObj2style)(a),i.couponModalCouponStyle=(0,o.cssObj2style)({backgroundImage:i.couponDialogCouponBgi}),e.content=r})}},buildByState:function(e,t){e=e||{},t=t||{};var o=e.dealstate||{},n=o.specialDealList||[],a={overOrderFree:o.overOrderFree,orderDetailLink:o.orderDetailLink,isValid:0==e.errCode,dealId:t.dealId,dealPayFeeTotal:o.dealPayFeeTotal,globalIDCard:o.globalIDCard,options:t,mainInfo:{},cashback:i.tools.buildCashback(e),gifts:i.tools.buildGifts(e),curtains:i.tools.buildCurtains(e),titles:i.tools.buildTitles(e),titleLink:o.titleLink,returnUrl:o.returnUrl,payAfterUse:o.payAfterUse,cashBackInfo:o.cashBackInfo,isAftUse:n.includes("isPayAfterUse")};a.backMoney=r.setBackMoneyObjByDone(a);var s=[];return 0==e.errCode&&e.dealstate&&(e.dealstate.orderWareList||[]).forEach(function(e){s.push(e.skuId)}),a.skuList=s,a},buildByOrderDetail:function(e,t){return e=e||{},t=t||{},{isValid:0==e.errCode,options:t}}};(0,require("../../common/function-track").createHook)(i,"done","bizdone",[]),exports.bizDoneTools=r,exports.tools=r,exports.builder=i;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/proxies/biz/done.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/proxies/doneProxy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.doneTools=exports.createProxy=void 0;var r=e(require("./models/done")),o=e(require("./biz/done")),t=e(require("../../../common/utils.js")),i=require("../common/function-track"),d=require("@base/url"),n=function(e){return(0,d.forceHttps)((0,d.getImgUrl)(e))},a={isWfczMobileCharge:function(e){e=e||{},console.log(e,"doneProxy");var r=((e.g.dealres||{}).dealstate||{}).virtual||{},o="wfcz"==e.orderType&&("33"==r.sendPay||"36"==r.sendPay);return o},isShowMobilecharge:function(e){return"mobilecharge"==(e=e||{}).orderType||a.isWfczMobileCharge(e)},showViewOrder:function(e){var r=(e=e||{}).options||{};return r.dealId&&("oilcard"!=e.orderType&&"train"!=e.orderType||!!r.orderRedirectUrl)},getSkuInfo:function(e){var r={};if(e&&0==e.errCode&&e.dealstate){var o=e.dealstate,t=o&&o.orderWareList,i=[];r.skuList=i,t&&Array.isArray(t)&&t.length>0&&t.forEach(function(e){i.push(e.skuId)})}return r}};exports.createProxy=function(e){var d={isEntity:!1,isValidOrderType:!1,downloadJxActInfo:{},cid3s:"",isDetailApi:!1},s={g:{dealres:null},orderType:"",options:e,state:d,load:function(){return this.loadEntityDetail()},loadEntityDetail:function(){var i=this;return r.getOrderDetail(e.dealId,e.sourcefrom).catch(function(e){return{}}).then(function(r){if(r=r||{},s.done=o.builder.buildByState(r,e),i.g.dealres=r,console.log(r,"主接口返回数据"),0==r.errCode&&r.dealstate){var n=r.dealstate,u=n.orderWareList,c=n.globalIDCard,l=[],p=[];if(u&&Array.isArray(u)&&u.length>0){var y=new Set;u.forEach(function(e){e.cid&&y.add(e.cid),e.cid1&&y.add(e.cid1),e.cid2&&y.add(e.cid2),-1==l.indexOf(e.venderId)&&0!=e.venderId&&l.push(e.venderId),p.push(e.skuId)}),d.cid3s=Array.from(y).join(",")}d.skuList=p||[];var f=n.dealPayFeeTotal||0,h=n.orderType||"",m={99:"oilcard",46:"train",37:"mobilecharge",87:"traffic",109:"wfcz"};s.orderType=m[h]||"";var v=n.virtual||{};+v.fromTime&&(v.fromTime=t.formatDate(+v.fromTime,"yyyy-MM-dd h:m"));var w=a.showViewOrder(i);s.done.isShowOrder=w,d.isEntity=!s.orderType;var g=n.rewardResult||{};console.log(s.orderType,n.rewardResult,1101,d.isEntity,s),Object.assign(d,{isDetailApi:!0,venderIds:l,showViewOrder:w,orderType:s.orderType,orderTypeEnum:h,shouldShowInfo:!0,userInfo:{name:n.recvName||"",mobile:n.recvMobile||"",address:n.recvAddr||""},rewardResult:{jumpOutLink:g&&g.jumpOutLink||"",jumpOutHint:g&&g.jumpOutHint||"",discount:g&&g.discount||"",type:g&&g.type||"",rewardIdent:g&&g.rewardIdent||""},buyReward:n.buyReward||"",anyOrderReward:n.anyOrderReward,price:f,payInfo:{payMoney:Number(f/100).toFixed(2)},isShowMobilecharge:a.isShowMobilecharge(s),idcardUpload:c,virtual:v,resourceEntry:n.resourceEntry})}return r})},queryJxDownload:function(){var e=(this.g.dealres||{}).dealstate||{};return Promise.resolve().then(function(){if(e.prize&&e.prize.prize>0&&e.prize.url)return r.getActRedPacketConfig("main_wxapp_act").then(function(r){if(r){var o={show:!0,url:e.prize.url,prize:((e.prize.prize||0)/100).toFixed(2),icon:1==e.prize.type?r.img:r.img2,type:e.prize.type,clickPtag:r.clickPtag||""};return d.downloadJxActInfo=o,o.icon&&(o.icon=n(o.icon)),r}})})}};return(0,i.createHook)(s,"done","proxy",[]),s},exports.doneTools=a;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/proxies/doneProxy.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/proxies/models/done.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t){var o={};for(var r in e)t.indexOf(r)>=0||Object.prototype.hasOwnProperty.call(e,r)&&(o[r]=e[r]);return o}function o(e,t){var o={deal_id:e||"",sourcefrom:t||"",t:(new Date).getTime()};return new Promise(function(e,t){i.getLoginPromise().then(function(r){s.get("https://wq.jd.com/bases/orderdetail/state",o,{success:function(o){o&&0!=Object.keys(o).length?e(o):t({code:-1,message:"抱歉，请求数据出错"})},fail:function(e){var o=e.code,r=e.message;t({code:o,message:r})}})},function(e){var o=e.code,r=e.message;t({code:o,message:r})})})}function r(e,t){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return new Promise(function(n,a){i.getLoginPromise().then(function(s){c.request.get({url:e,data:t}).then(function(c){var s=c.body;c.header;if(s&&0!=Object.keys(s).length)if(13==s.errId||13==s.retcode||13==s.errno||13==s.errcode||9999==s.iRet){if(o>=1)return void a({code:77713,message:"登录失败或用户未授权"});i.doLogin().then(function(){n(r(e,t,++o))},function(e){a({code:e,message:"登录失败或用户未授权"})})}else n(s);else a({code:-1,message:"抱歉，请求数据出错"})},function(e){var t=e.code,o=e.message;a({code:t,message:o})})}).catch(function(e){var t=e.code,o=e.message;a({code:t,message:o})})})}function n(){return h||(h=new Promise(function(e,t){c.request.get("https://wq.360buyimg.com/data/ppms/js/ppms.pagev36430.jsonp").then(function(t){e(t&&t.body&&t.body.data&&t.body.data.length>0?t.body.data:[])},function(t){e([])})}))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryActRedPacketPpmsData=exports.getActRedPacketConfig=exports.getWxssBanner=exports.getGiftEntry=exports.getOrderDetail=exports.queryDealActive=exports.searchjson=exports.drawShopGift=exports.addShopFav=exports.loadBatchGetShopInfoByVenderId=exports.LoadBatchQueryShopFavGift=void 0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(e[r]=o[r])}return e},c=require("../../../../common/request/request.js"),i=e(require("../../../../common/login/login.js")),s=e(require("../../common/pay_request")),d=e(require("../../../../common/fe_helper")),u=require("@base/cookie"),p={BatchQueryShopFavGift:"https://wq.jd.com/mjgj/column/BatchQueryShopFavGift",BatchGetShopInfoByVenderId:"https://wq.jd.com/mshop/BatchGetShopInfoByVenderId",AddShopFav:"https://wq.jd.com/fav/shop/AddShopFav",DrawShopGift:"https://wq.jd.com/mjgj/column/DrawShopGift",searchjson:"https://wqsou.jd.com/search/searchjson",QueryDealActive:"https://wq.jd.com/jdcashback/active/QueryDealActive"},f=null,h=null;exports.LoadBatchQueryShopFavGift=function(e){var t={venderIds:(e||"").split(",").slice(0,30).join(","),channel:6,r:Math.random()};return r(p.BatchQueryShopFavGift,t)},exports.loadBatchGetShopInfoByVenderId=function(e){var t={venderIds:e,r:Math.random()};return r(p.BatchGetShopInfoByVenderId,t)},exports.addShopFav=function(e,t){var o={shopId:e,venderId:t,r:Math.random(),callback:"addShopFav"};return r(p.AddShopFav,o)},exports.drawShopGift=function(e,t){var o={venderId:e,activityId:t,channel:6,r:Math.random()};return r(p.DrawShopGift,o).then(function(e){return 0==e.errcode?"STATE_RECEIVED":402==e.errcode?"STATE_OVER":201==e.errcode?"STATE_RECEIVED_MULTI":"ERROR"}).catch(function(){return"ERROR"})},exports.searchjson=function(e){var o=e.shopId,n=(e.key,t(e,["shopId","key"]));return new Promise(function(e,t){if(!o)return t(),!1;var c=a({key:"ids,,"+o,datatype:1,page:1,merge_sku:"yes",qp_disable:"yes"},n);r(p.searchjson,c).then(function(o){if(!o||0!=o.retcode)return t(),!1;e(o)}).catch(function(e){t(e)})})},exports.queryDealActive=function(e){var t={deal:e,channel:3,r:Math.random()};return r(p.QueryDealActive,t)},exports.getOrderDetail=function(e,t){var r=getApp().userInfo,n=wx.getAccountInfoSync().miniProgram.envVersion;console.log(getApp(),121,n);var a={url:"https://api.m.jd.com/client.action",header:{"Content-Type":"multipart/form-data",accept:"application/json"},data:{functionId:"order_buy_finish",appid:"wx_mp_core",sourcefrom:t||"",t:(new Date).getTime(),loginType:11,loginWQBiz:"golden-trade",body:JSON.stringify({appid:getApp().appId,orderId:e||"",pin:r.pin,pinType:r.pinStatus,externalLoginType:1,loginType:1,appType:1,bizType:"2",source:"-1",platform:"2",uuid:(0,u.get)("visitkey")})},channel:"http-direct"};return c.request.get(a).then(function(r){var n=r.body;if("0"!==n.code||!n.body||0==Object.keys(n.body).length)throw new Error("抱歉，请求数据出错");return 0==n.code&&"202"==n.body.errorCode?o(e,t):n.body}).catch(function(e){console.log(e)})},exports.getGiftEntry=function(e){var t={orderid:e};return new Promise(function(e,o){i.getLoginPromise().then(function(r){s.get("https://wq.jd.com/activep3/gouwuhongbao/QueryHongbaoEntrance",t,{success:function(t){t&&0!=Object.keys(t).length?e(t):o({code:-1,message:"抱歉，请求数据出错"})},fail:function(e){var t=e.code,r=e.message;o({code:t,message:r})}})},function(e){var t=e.code,r=e.message;o({code:t,message:r})})})},exports.getWxssBanner=function(){return f=f||new Promise(function(e,t){c.request.get("https://wq.360buyimg.com/data/ppms/js/ppms.pagev34502.jsonp").then(function(t){if(t&&t.body&&t.body.data&&t.body.data.length>0){for(var o={},r=d.getServerTime(),n=0,a=t.body.data.length;n<a;n++){var c=t.body.data[n];if(!(c.startTime&&+new Date(c.startTime)>r||c.endTime&&+new Date(c.endTime)<r)){o=c;break}}e(o)}else e({})},function(t){e({})})})},exports.getActRedPacketConfig=function(e){return n().then(function(t){for(var o=void 0,r=d.getServerTime(),n=0,a=t.length;n<a;n++){var c=t[n];if(!(c.startTime&&+new Date(c.startTime)>r||c.endTime&&+new Date(c.endTime)<r||e!=c.actType)){o=c;break}}return o})},exports.queryActRedPacketPpmsData=n;
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/proxies/models/done.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/pay_second/proxies/models/ppms.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.pagev37194=exports.pagev37150=void 0;var e=require("../../../../common/request/request.js");exports.pagev37150=function(){return e.request.get("https://wq.360buyimg.com/data/ppms/js/ppms.pagev37150.jsonp").catch(function(){return{}}).then(function(e){return((e=e||{}).body||{}).data||[]})},exports.pagev37194=function(){return e.request.get("https://wq.360buyimg.com/data/ppms/js/ppms.pagev37194.jsonp").catch(function(){return{}}).then(function(e){return((e=e||{}).body||{}).data||[]})};
},{isPage:false,isComponent:false,currentFile:'pages/pay_second/proxies/models/ppms.js'});$gwx21_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_0 || [];
function gz$gwx21_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_0=true;
var x=['./pages/pay_second/address/address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/address/address.wxml'] = [$gwx21_XC_0, './pages/pay_second/address/address.wxml'];else __wxAppCode__['pages/pay_second/address/address.wxml'] = $gwx21_XC_0( './pages/pay_second/address/address.wxml' );
	;__wxRoute = "pages/pay_second/address/address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/address/address.js";define("pages/pay_second/address/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../common/fe_report/usability.js")),r=require("@base/cookie");(0,require("../common/base-page").basePayPage)({onLoad:function(o){this.$goto("/pages/pay/address/address",o,"redirectTo"),e.umpBiz({bizid:619,operation:119,result:0,message:encodeURIComponent(JSON.stringify(o||"")+"【wxappType】"+(0,r.get)("wxapp_type"))}),e.umpBiz({bizid:1825,operation:65,result:0,message:encodeURIComponent(JSON.stringify(o||"")+"【wxappType】"+(0,r.get)("wxapp_type"))})}});
},{isPage:true,isComponent:true,currentFile:'pages/pay_second/address/address.js'});require("pages/pay_second/address/address.js");$gwx21_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_1 || [];
function gz$gwx21_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'aditem_layout'])
Z([3,'pay_info'])
Z([3,'info'])
Z([[2,'!'],[[7],[3,'shouldShowInfo']]])
Z([[7],[3,'shouldShowInfo']])
Z([[7],[3,'miandanText']])
Z([[7],[3,'showViewOrder']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'options']],[3,'venderId']],[[2,'!='],[[6],[[7],[3,'options']],[3,'venderId']],[1,'0']]],[[6],[[7],[3,'options']],[3,'shopId']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'aditem']],[3,'status']],[1,'error']],[[6],[[7],[3,'aditem']],[3,'shopName']]])
Z([3,'onStoreTap'])
Z([3,'store_layout'])
Z([[6],[[7],[3,'aditem']],[3,'rectLogo']])
Z([[6],[[7],[3,'aditem']],[3,'shopFansNum']])
Z([[2,'&&'],[[7],[3,'hotProducts']],[[6],[[7],[3,'hotProducts']],[3,'length']]])
Z([3,'sku'])
Z([[7],[3,'hotProducts']])
Z([3,'id'])
Z([3,'onHotProductTap'])
Z([3,'product_layout'])
Z([[6],[[7],[3,'sku']],[3,'id']])
Z([[6],[[7],[3,'sku']],[3,'img']])
Z([[6],[[7],[3,'sku']],[3,'isPingou']])
Z([[6],[[7],[3,'sku']],[3,'price']])
Z([[6],[[7],[3,'sku']],[3,'title']])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_1=true;
var x=['./pages/pay_second/done/components/done-ad/done-ad.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
else{oD.wxVkey=2
var fE=_n('view')
_rz(z,fE,'class',1,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',2,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
if(_oz(z,6,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var tM=_v()
_(cF,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
var bO=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,12,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,13,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
}
var eN=_v()
_(cF,eN)
if(_oz(z,14,e,s,gg)){eN.wxVkey=1
var oR=_v()
_(eN,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['bindtap',18,'class',1,'data-id',2,'data-img',3,'data-is-pingou',4,'data-price',5,'data-title',6],[],hU,cT,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,25,hU,cT,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(oV,oX)
return oV
}
oR.wxXCkey=2
_2z(z,16,fS,e,s,gg,oR,'sku','index','id')
}
tM.wxXCkey=1
eN.wxXCkey=1
}
cF.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/done-ad/done-ad.wxml'] = [$gwx21_XC_1, './pages/pay_second/done/components/done-ad/done-ad.wxml'];else __wxAppCode__['pages/pay_second/done/components/done-ad/done-ad.wxml'] = $gwx21_XC_1( './pages/pay_second/done/components/done-ad/done-ad.wxml' );
	;__wxRoute = "pages/pay_second/done/components/done-ad/done-ad";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/done-ad/done-ad.js";define("pages/pay_second/done/components/done-ad/done-ad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}var t=function(){function e(e,t){var a=[],r=!0,o=!1,d=void 0;try{for(var s,i=e[Symbol.iterator]();!(r=(s=i.next()).done)&&(a.push(s.value),!t||a.length!==t);r=!0);}catch(e){o=!0,d=e}finally{try{!r&&i.return&&i.return()}finally{if(o)throw d}}return a}return function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=require("../../../../../bases/component"),r=require("../../../proxies/models/done"),o=require("../../../../../common/logger.js"),d=e(require("../../../common/report")),s=e(require("../../../../../common/navigator.js")),i=require("../../ptags"),n=new o.Logger("payDone");new a.JDComponent({properties:{options:{type:Object,value:{},observer:function(){var e=this.data.options||{},t=e.dealId||"",a=e.venderId||"",r=e.shopId||"";this.setData({dealId:t,venderId:a,"aditem.shopId":r,"aditem.venderId":a,shopId:r})}}},data:{loading:!0,dealId:"",venderId:"",shopId:"",aditem:{venderId:"",shopId:"",rectLogo:"",shopName:"",shopFansNum:"",status:"normal"}},attached:function(){this.loadAdDetail()},methods:{btnTap:function(e){var t=e.currentTarget.dataset.type,a=this.data.options||{};switch(t){case"order":d.addPtag(i.PtagConstants.PAUY_DONE_DEAL_CLICK),this.$goto("/pages/order/detail/detail",{id:a.dealId,source:"paysuc"},"redirectTo");break;case"store":d.addPtag(i.PtagConstants.PAUY_DONE_LOOK_AROUND_CLICK);var r=this.data.aditem.venderId,o=this.data.aditem.shopId;(r||o)&&this.$goto("/pages/h5/index",{url:"https://wqshop.jd.com/mshop/gethomepage?"+(r&&"0"!=r?"venderid="+r:"shopId="+o)},"redirectTo")}},showLoading:function(e){this.data.loading!=e&&this.setData({loading:e})},onStoreTap:function(){var e=this.data.venderId,t=this.data.shopId;(e||t)&&d.addPtag(i.PtagConstants.PAUY_DONE_STORE_CLICK,{venderid:e,shopid:t})},onEndterStoreTap:function(){var e=this.data.venderId,t=this.data.shopId;(e||t)&&this.$goto("/pages/h5/index",{url:"https://wqshop.jd.com/mshop/gethomepage?"+(e&&"0"!=e?"venderid="+e:"shopId="+t)},"redirectTo")},onHotProductTap:function(e){var t=e.currentTarget.dataset,a=t.id,r=t.price,o=t.img,n=t.title,h=t.isPingou,c={price:r,sku:a,cover:o,name:n};d.addPtag(i.PtagConstants.PAUY_DONE_HOT_PRODUCT_CLICK,{skuid:a}),s.gotoItem(c,{isPingou:h})},loadAdDetail:function(){var e=this,a=this.data,o=a.dealId,s=a.venderId,h=a.shopId;(0,r.getOrderDetail)(o).then(function(t){if(0==t.errCode&&t.dealstate){var a=t.dealstate;e.setData({loading:!1,shouldShowInfo:!0,name:a.recvName||"",price:a.dealPayFeeTotal||0,mobile:a.recvMobile||"",address:a.recvAddr||"",showViewOrder:!0});var r=a.orderWareList;if(r&&Array.isArray(r)&&r.length>0){var o=new Set;r.forEach(function(e){e.cid&&o.add(e.cid),e.cid1&&o.add(e.cid1),e.cid2&&o.add(e.cid2)});var d=Array.from(o).join(",");e.triggerEvent("eventAd",d)}}else e.showLoading(!1),n.error(t.errMsg?t.errMsg+"("+t.errCode+")":"网络繁忙，请稍候再试")}).catch(function(t){var a=t.code,r=t.message;e.showLoading(!1),n.error(r?r+"("+a+")":"网络繁忙，请稍候再试")}),(s||h)&&(this.setData({"aditem.status":"normal"}),(0,r.loadBatchGetShopInfoByVenderId)(s&&"0"!=s?s:h).then(function(a){var r=a.data;if(r&&r[0]&&0==a.errcode){var o=r[0],n=o.shopInfo.shopFansNum;if(n>=1e4){n/=1e4;var c=(n+="").split("."),p=t(c,2),u=p[0],g=p[1],l=void 0===g?"0":g;n=+l[0]?u+"."+l[0]+"万":u+"万"}d.addPtag(i.PtagConstants.PAUY_DONE_STORE_EXPOSURE,{venderid:s,shopid:h}),e.setData({"aditem.rectLogo":e.helper.getImg(o.squareLogo),"aditem.shopName":o.shopInfo.shopName,"aditem.shopFansNum":n})}else e.setData({"aditem.status":"error"})}).catch(function(t){e.setData({"aditem.status":"error"})}),(0,r.searchjson)({shopId:h,pagesize:10,sort_type:"sort_totalsales15_desc",sort_type_show_more:"yes"}).then(function(t){if(0==t.retcode){var a=t.data&&t.data.searchm&&t.data.searchm.Paragraph||[];e.setData({hotProducts:a.map(function(t){var a=t.Content,r=void 0===a?{}:a,o=t.pinGou,s=void 0===o?{}:o,n=t.dredisprice,h=t.wareid;return d.addPtagExposure(i.PtagConstants.PAUY_DONE_HOT_PRODUCT_EXPOSURE,{skuid:h}),{id:h,price:n,title:r.warename,isPingou:s&&""!=s.bp,img:e.helper.getImg(r.imageurl)}})})}}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/done-ad/done-ad.js'});require("pages/pay_second/done/components/done-ad/done-ad.js");$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'toastShow']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'] = [$gwx21_XC_2, './pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'];else __wxAppCode__['pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'] = $gwx21_XC_2( './pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml' );
	;__wxRoute = "pages/pay_second/done/components/done-buyfirst-toast/done-toast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/done-buyfirst-toast/done-toast.js";define("pages/pay_second/done/components/done-buyfirst-toast/done-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component"),a=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/report")),e=require("../../ptags");new t.JDComponent({properties:{rewardResult:{type:Object,value:{jumpOutLink:"",jumpOutHint:"",discount:"",type:"",rewardIdent:""},observer:function(){this.toastShow()}}},data:{toastShow:!1,isClick:!1,timer:3,btnText:"去领取",Time:""},attached:function(){this.toastShow()},methods:{toastShow:function(){console.log(this.data.rewardResult,this.data.rewardResult.jumpOutLink,"this.data.rewardResult.discount");var t=this.data.rewardResult;1==t.rewardIdent&&t.discount&&(this.setData({toastShow:!0}),a.addPtagExposure(e.PtagConstants.REWARD_IDENT_EXPOSURE),1==this.data.toastShow&&this.countDown())},jumpUrlClick:function(){a.addPtag(e.PtagConstants.REWARD_IDENT_CLICK),this.setData({isClick:!0}),this.jumpUrl()},jumpUrl:function(){var t=this.data.rewardResult.jumpOutLink;this.$goto("/pages/h5/index",{url:t},"navigateTo"),this.setData({toastShow:!1})},onClickClose:function(){this.setData({toastShow:!1}),clearInterval(this.data.Time),this.triggerEvent("onClickClose",this.data.toastShow)},countDown:function(){var t=this,a=this.data.timer;this.data.Time=setTimeout(function(){t.setData({timer:a-1}),t.countDown()},1e3),0==a&&0==this.data.isClick&&(clearInterval(this.data.Time),this.jumpUrl())}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/done-buyfirst-toast/done-toast.js'});require("pages/pay_second/done/components/done-buyfirst-toast/done-toast.js");$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay_info'])
Z([[7],[3,'payInfoStyle']])
Z([[6],[[7],[3,'profile']],[3,'isOrderValid']])
Z([[6],[[6],[[7],[3,'profile']],[3,'textLink']],[3,'show']])
Z([3,'onTextLinkTap'])
Z([3,'pay_info-link'])
Z([[6],[[6],[[7],[3,'profile']],[3,'textLink']],[3,'tagImage']])
Z([[2,'&&'],[[7],[3,'resourceEntry']],[[2,'>='],[[6],[[7],[3,'resourceEntry']],[3,'length']],[1,2]]])
Z([3,'resource_entry_container'])
Z([[7],[3,'resourceEntry']])
Z([3,'item'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'-'],[1,3],[[2,'%'],[[6],[[7],[3,'resourceEntry']],[3,'length']],[1,3]]])
Z(z[10])
Z([[2,'<'],[[6],[[7],[3,'resourceEntry']],[3,'length']],[1,3]])
Z([[7],[3,'loading']])
Z([[2,'!'],[[2,'!'],[[7],[3,'idcardUpload']]]])
Z([[7],[3,'actRedPacketBannerImg']])
Z([3,'wxsspop'])
Z([[6],[[7],[3,'toast']],[3,'content']])
Z([[2,'!='],[[6],[[7],[3,'toast']],[3,'icon']],[1,'none']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/pay_second/done/components/done-common/done-common.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
var x5=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,2,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,3,e,s,gg)){f7.wxVkey=1
var h9=_mz(z,'view',['bind:tap',4,'class',1],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,6,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(f7,h9)
}
var c8=_v()
_(x5,c8)
if(_oz(z,7,e,s,gg)){c8.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',8,e,s,gg)
var oBB=_v()
_(cAB,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_v()
_(eFB,oHB)
if(_oz(z,11,tEB,aDB,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
return eFB
}
oBB.wxXCkey=2
_2z(z,9,lCB,e,s,gg,oBB,'item','index','item')
var xIB=_v()
_(cAB,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
if(_oz(z,14,cLB,fKB,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
return hMB
}
xIB.wxXCkey=2
_2z(z,12,oJB,e,s,gg,xIB,'item','index','item')
_(c8,cAB)
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(r,x5)
var b3=_v()
_(r,b3)
if(_oz(z,15,e,s,gg)){b3.wxVkey=1
}
else{b3.wxVkey=2
var oPB=_v()
_(b3,oPB)
if(_oz(z,16,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(b3,lQB)
if(_oz(z,17,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
}
var aRB=_n('wxss-pop')
_rz(z,aRB,'id',18,e,s,gg)
_(r,aRB)
var o4=_v()
_(r,o4)
if(_oz(z,19,e,s,gg)){o4.wxVkey=1
var tSB=_v()
_(o4,tSB)
if(_oz(z,20,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/done-common/done-common.wxml'] = [$gwx21_XC_3, './pages/pay_second/done/components/done-common/done-common.wxml'];else __wxAppCode__['pages/pay_second/done/components/done-common/done-common.wxml'] = $gwx21_XC_3( './pages/pay_second/done/components/done-common/done-common.wxml' );
	;__wxRoute = "pages/pay_second/done/components/done-common/done-common";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/done-common/done-common.js";define("pages/pay_second/done/components/done-common/done-common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}var e=function(){function t(t,e){var o=[],a=!0,n=!1,i=void 0;try{for(var r,s=t[Symbol.iterator]();!(a=(r=s.next()).done)&&(o.push(r.value),!e||o.length!==e);a=!0);}catch(t){n=!0,i=t}finally{try{!a&&s.return&&s.return()}finally{if(n)throw i}}return o}return function(e,o){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},a=require("../../../../../bases/component"),n=require("@base/cookie"),i=t(require("../../../proxies/models/done")),r=require("../../../proxies/models/ppms"),s=t(require("../../../../../common/fe_helper")),d=t(require("../../../common/report")),c=require("../../ptags"),p=require("../../../proxies/doneProxy"),l=require("../../../common/utils"),g=require("@base/url"),u=require("../../../../../config-api"),h=(0,n.get)("wxapp_type")||"";new a.JDComponent({properties:{options:{type:Object,value:""}},data:{isEntity:!1,options:{},loading:!0,isValidOrderType:!1,idcardUpload:"",orderType:"",price:"",userInfo:{name:"",mobile:"",address:""},mobileRecharge:{payMoney:0,mobile:"",facePrice:0},traffic:{payMoney:0,mobile:"",faceAmount:0,areaUsed:"全国",validDate:""},oilcard:{payMoney:0,wareName:"",fromTime:0,passengers:""},train:{payMoney:0,wareName:"",fromTime:0},collection:{shopLogoUrl:"",shopName:"",shopFansNum:0,isCollected:!1},shouldShowInfo:!1,showCollectionGiftAlert:!1,wxsst:"",wxssBannerImg:"",wxssPop:{show:!1,isAniCloseing:!1,img:""},giftModel:{show:!1,shopGift:null,venderId:null,shopId:null,memberPoints:null},redpacketPop:{},isGotoRedpacketPage:!1,showViewOrder:!1,actRedPacketBannerImg:"",profile:{},functionalProfile:{}},pageLifetimes:{show:function(){(this.g||{}).isGotoRedpacketPage&&this.setData({isGotoRedpacketPage:!0})}},attached:function(){var t=this;console.log(this.data,"done-common");var a=this.data.options||{};this.store={isNeedOrderHook:!1,doneConfig:{}},this.proxy=(0,p.createProxy)(a),this.emit("proxy",this.proxy);var n={options:a,venderId:a.venderId||"",shopId:a.shopId||"","profile.actions":this.actions()};this.setData(n),this.g={isGotoRedpacketPage:!1,actRedPacketInfo:{},dealInfo:{}},this.options=a,this.bannerJumpUrl="",this.bannerJumpParam="",this.jumpType="0",this.cid3s="",this.venderId="",this.shopId="";var g={handleEntity:function(e){var o=(e=e||{}).dealstate||{},n=t.proxy.state;if(a.wxsst){var r=t.selectComponent("#wxsspop");r&&r.load(a).then(function(e){e&&t.setData(e)})}else{var c=t.selectComponent("#downloadjxapp");c&&c.load(o),o.activity={activityType:"jdxcxhdcx",miniProPath:""},o.activity&&i.getActRedPacketConfig(o.activity.activityType).then(function(e){e&&e.img&&(t.g.actRedPacketInfo={url:o.activity.miniProPath||e.imgUrl||"",clickPtag:e.clickPtag||""},t.setData({actRedPacketBannerImg:e.img&&s.getImg(e.img)}),e.ptag&&d.addPtagExposure(e.ptag))})}a.wxsst||t.loadMianDanCfg(),t.cid3s=n.cid3s},handleLoad:function(e){0==(e=e||{}).errCode?t.onOrderDetail("success"):t.onOrderDetail("fail");var a=t.proxy.state||{};if(console.log(e,11,a),a.idcardUpload&&d.addPtagExposure(c.PtagConstants.IDCARD_UPLOAD_EXPOSURE),a.resourceEntry&&a.resourceEntry.length>=2){d.addPtagExposure(c.PtagConstants.RESOURCE_STATE_EXPOSURE);var n=a.resourceEntry.filter(function(t){return"group"===t.type}).map(function(t){return t.cid});n.length>0&&d.addPtagExposure(c.PtagConstants.RESOURCE_STATE_GROUP_EXPOSURE,{cids:n.join(",")})}var i=a.payInfo||{},r=a.virtual||{};console.log(e.errCode,"err"),t.isOrderValid=0==e.errCode;var s=p.doneTools.getSkuInfo(e).skuList||[];s&&s.length?t.initGuessLike({queryParams:{sku:s.join(",")}}):t.initGuessLike(),console.log(a.isEntity,1212,r.payMoney),t.setData(o({"profile.isOrderValid":t.isOrderValid,"profile.actions":t.actions(),"profile.showPrice":a.isEntity?i.payMoney:(0,l.formatPrice)(r.payMoney),"functionalProfile.venderIds":a.venderIds,"functionalProfile.isEntity":a.isEntity,"functionalProfile.dealId":t.options.dealId},a,{loading:!1}),function(){a.isEntity&&g.handleEntity(e)})}},u=(0,r.pagev37150)(),h=this.proxy.load();Promise.all([h.catch(function(){return{}}),u.catch(function(){return{}})]).then(function(o){var a=e(o,2),n=a[0],i=a[1];console.log(n,i,"loadRes,ppmsdata"),t.handleBtnHookPPMSData(i),g.handleLoad(n)})},methods:{handleBtnHookPPMSData:function(t){t=t||[];var e=this.proxy.state||{};console.log(e.buyReward,"proxyproxy");var o={};o=1==e.buyReward?t[1]||{}:t[0]||{};var a=[],n=[],i=[],r=[];if(!e.isValidOrderType){["btnImage","bg_image"].forEach(function(t){o[t]&&(o[t]=s.getImg(o[t]))});var c="1"==o.open;c&&o.btnExpRd&&o.btnExpRd&&d.addPtagExposure(o.btnExpRd),o.bg_image&&a.push("background-image: url("+o.bg_image+");background-repeat: no-repeat;background-size: 100% auto;"),c&&(o.btnImage&&n.push("background-image: url("+o.btnImage+");background-repeat: no-repeat;background-size: cover"),o.btnTextColor&&n.push("color:"+o.btnTextColor)),o.btnOrderColor&&i.push("color:"+o.btnOrderColor),o.allBtnBorderColor&&(r.push("border-color:"+o.allBtnBorderColor),"transparent"==o.allBtnBorderColor&&r.push("border-width: 0")),this.store.isNeedOrderHook=c,this.store.doneConfig=o,this.store.btnStyle=r.join(";"),this.store.btnOrderStyle=r.concat(i).join(";"),this.store.btnHomeStyle=r.concat(n).join(";"),this.setData({"profile.actions":this.actions(),"profile.textLink":this.textLink(),payInfoStyle:a.join(";")})}},getTextLink:function(){var t=this.store.doneConfig;return console.log(t,"doneConfig"),(t.textLink||[])[0]||{}},textLink:function(){var t=this.getTextLink(),e={show:!1,linkText:"",jumpUrl:"",tagImage:""};return(0,l.isInTimeSpan)({startTime:t.startTime,endTime:t.endTime})&&(e.show=!0,e.tagImage=s.getImg(t.tagImage),e.jumpUrl=t.jumpUrl||"",e.linkText=t.linkText||"",d.addPtagExposure(t.expPtag)),e},actions:function(){var t=this.store,e=t.isNeedOrderHook,o=t.doneConfig,a=t.btnStyle,n=t.btnOrderStyle,i=t.btnHomeStyle,r=[];return this.isOrderValid&&r.push({style:n,type:"order",content:"查看订单"}),"train"==this.proxy.orderType&&r.push({style:a,type:"train",content:"买返程票"}),r.push({style:i,class:"pay_info-action--main",type:"index",content:e&&o.btnText||"去首页"}),r},btnTap:function(t){var e=t.currentTarget.dataset.index,o=(((this.data.profile||{}).actions||[])[e]||{}).type,a=this.options||{};switch(o){case"order":d.addPtag(c.PtagConstants.PAUY_DONE_CHECK_ORDER_BUTTON_CLICK),"train"==this.proxy.orderType&&d.addPtag(c.PtagConstants.PAUY_DONE_TRAIN_CHECK_ORDER_BUTTON_CLICK),["oilcard","train"].indexOf(this.proxy.orderType)>-1?this.$goto("/pages/h5/index",{url:a.orderRedirectUrl||""}):this.$goto("/pages/order/detail/detail",{id:a.dealId,source:"paysuc"},"redirectTo");break;case"index":d.addPtag(c.PtagConstants.PAUY_DONE_BACK_INDEX_BUTTON_CLICK),"train"==this.proxy.orderType&&d.addPtag(c.PtagConstants.PAUY_DONE_TRAIN_BACK_INDEX_BUTTON_CLICK);var n=this.store.doneConfig||{};if(this.store.isNeedOrderHook&&n.btnUrl)return n.btnRd&&d.addPtag(n.btnRd),void this.$goto(n.btnUrl,"redirectTo");this.$goto((0,u.getHomePage)(),{},"redirectTo");break;case"train":d.addPtag(c.PtagConstants.PAUY_DONE_TRAIN_BUY_TICKET_BUTTON_CLICK),this.$goto("https://train.m.jd.com?wxapp_type="+h,{},"redirectTo")}},goIdcardUpload:function(){var t=this.data.idcardUpload;d.addPtag(c.PtagConstants.IDCARD_UPLOAD_TAP),t&&this.$goto("/pages/h5/index",{url:"https://wq.jd.com/pinbind/pintokenredirect?biz=global_id_upload&url="+encodeURIComponent(t+(t.indexOf("?")>-1?"&":"?")+"ch=2&rurl="+encodeURIComponent("/pages/pay_second/done/done?dealId="+this.options.dealId))})},showToast:function(t){var e=this;t=t||{},this.setData({toast:t}),this.$setTimeout(function(){return e.hideToast()},t.duration||1500)},hideToast:function(){this.setData({toast:{}})},onOrderDetail:function(t){},loadMianDanCfg:function(){var t=this.selectComponent("#payinfo");t&&t.loadMianDanCfg()},showLoading:function(t){this.data.loading!=t&&this.setData({loading:t})},bannerTap:function(t){d.addPtag(c.PtagConstants.PAUY_DONE_BANNER_CLICK),this.gotoRedpacketPage()},actRedPacketBannerTap:function(t){this.g.actRedPacketInfo.clickPtag&&d.addPtag(this.g.actRedPacketInfo.clickPtag),this.g.actRedPacketInfo.url&&this.$goto(this.g.actRedPacketInfo.url,"redirectTo")},onRedpacketPopTap:function(t){d.addPtag(c.PtagConstants.PAUY_DONE_BANNER_POP_CLICK),this.gotoRedpacketPage()},onRedpacketPopCloseTap:function(t){var e=this;wx.createSelectorQuery().select("#redpacketBanner").boundingClientRect(function(t){e.setData({"redpacketPop.bannerTop":t&&t.top+(t&&t.height)/2},function(){e.setData({"redpacketPop.isAniCloseing":!0}),e.$setTimeout(function(){e.setData({"redpacketPop.show":!1,"redpacketPop.isAniCloseing":!1})},600)})}).exec()},gotoRedpacketPage:function(){if("1"==this.jumpType&&this.bannerJumpUrl){this.g.isGotoRedpacketPage=!0;var t=this.hbid?"/pages/activity/tradehb/index/index?hbid="+this.hbid:"/pages/activity/tradehb/index/index?orderid="+this.options.dealId;this.$goto(t)}else"2"==this.jumpType&&this.bannerJumpUrl&&(this.g.isGotoRedpacketPage=!0,this.$goto("/pages/h5/index",{url:(0,g.addUrlParam)("https://"+this.bannerJumpUrl,{cid:this.cid3s,dealid:this.options.dealId,totalprice:this.data.price})}))},onReadpacketLoaded:function(){d.addPtagExposure(c.PtagConstants.PAUY_DONE_BANNER_POP_EXPOSURE),this.setData({"redpacketPop.popImgLoaded":!0})},onReachBottom:function(){},emit:function(t,e){this.triggerEvent("event",{type:t,options:e})},initGuessLike:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log(t,1);var e={appType:"jd-mall",recId:10255,paging:!0,rdConfig:{exposure:c.PtagConstants.PAUY_DONE_CNXH_EXPOSURE,click:c.PtagConstants.PAUY_DONE_CNXH_CLICK}},a=o({},e,t,{bottomText:""});this.emit("guess",a)},onTextLinkTap:function(){var t=this.getTextLink();this.$goto(t.jumpUrl),d.addPtag(t.clickPtag)},onResourceEntryTap:function(t){var e=t.currentTarget.dataset.url;if(e){e.startsWith("http")?this.$goto("/pages/h5/index",{url:e}):this.$goto(e);var o=t.currentTarget.dataset.cid;"group"===t.currentTarget.dataset.type&&o&&d.addPtagExposure(c.PtagConstants.RESOURCE_STATE_GROUP_CLICK,{cid:o})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/done-common/done-common.js'});require("pages/pay_second/done/components/done-common/done-common.js");$gwx21_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_4 || [];
function gz$gwx21_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_4=true;
var x=['./pages/pay_second/done/components/done-orderreward-toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/done-orderreward-toast/index.wxml'] = [$gwx21_XC_4, './pages/pay_second/done/components/done-orderreward-toast/index.wxml'];else __wxAppCode__['pages/pay_second/done/components/done-orderreward-toast/index.wxml'] = $gwx21_XC_4( './pages/pay_second/done/components/done-orderreward-toast/index.wxml' );
	;__wxRoute = "pages/pay_second/done/components/done-orderreward-toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/done-orderreward-toast/index.js";define("pages/pay_second/done/components/done-orderreward-toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component"),a=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/report")),e=require("../../ptags");new t.JDComponent({properties:{rewardData:{type:Object,value:{text:"",buttonName:"",buttonLink:"",discount:"",imageLink:""}},trackParams:{type:Object,value:{redbag:"",button_clerk:"",skuid:""}}},data:{},attached:function(){console.log("attached. reward data",this.data.rewardData),a.addPtagExposure(e.PtagConstants.ORDER_REWARD_EXPOSURE,this.properties.trackParams)},methods:{jumpUrlClick:function(){var t=this.data.rewardData.buttonLink;this.$goto(t),this.triggerEvent("onCloseOrderReward",!1),a.addPtag(e.PtagConstants.ORDER_REWARD_BTN_CLICK,this.properties.trackParams)},closeToast:function(){this.triggerEvent("onCloseOrderReward",!1),a.addPtag(e.PtagConstants.ORDER_REWARD_CLOSE_CLICK,this.properties.trackParams)}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/done-orderreward-toast/index.js'});require("pages/pay_second/done/components/done-orderreward-toast/index.js");$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wxssPop']],[3,'show']])
Z([[2,'&&'],[[6],[[7],[3,'wxssPop']],[3,'show']],[[2,'!'],[[6],[[7],[3,'wxssPop']],[3,'isAniCloseing']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(r,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'] = [$gwx21_XC_5, './pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'];else __wxAppCode__['pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'] = $gwx21_XC_5( './pages/pay_second/done/components/wxss-pop/wxss-pop.wxml' );
	;__wxRoute = "pages/pay_second/done/components/wxss-pop/wxss-pop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/wxss-pop/wxss-pop.js";define("pages/pay_second/done/components/wxss-pop/wxss-pop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var s=require("../../../../../bases/component"),t=function(s){if(s&&s.__esModule)return s;var t={};if(null!=s)for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n]);return t.default=s,t}(require("../../../common/report")),n=require("../../ptags"),e=require("../../../proxies/models/done");new s.JDComponent({properties:{},data:{wxsst:""},attached:function(){this.onWxssBannerPopTap=this.helper.throttle(this.onWxssBannerPopTap.bind(this),3e3)},methods:{load:function(s){var e=this,o=(s=s||{}).wxsst;if(o)return this.options=s,this.getWxssBanner().then(function(s){if(s.img||s.popImg){var a={wxsst:o||""};return s.img?(a.wxssBannerImg=e.helper.getImg(s.img,710,260),t.addPtagExposure(n.PtagConstants.WXSYS_DONE_BANNER_EXPOSURE)):a.wxssBannerImg="",s.popImg?(a.wxssPop={show:!0,isAniCloseing:!1,img:e.helper.getImg(s.popImg,400,478)},t.addPtagExposure(n.PtagConstants.WXSYS_DONE_POP_BANNER_EXPOSURE)):a.wxssPop={show:!1,isAniCloseing:!1,img:""},e.setData(a),a}})},onWxssBannerPopTap:function(s){t.addPtag(n.PtagConstants.WXSYS_DONE_POP_BANNER_CLICK),this.$goto("/pages/pay_second/payGift/index",{wxsst:this.options.wxsst,dealId:this.options.dealId},"redirectTo")},onWxssBannerPopCloseTap:function(s){var e=this;t.addPtag(n.PtagConstants.WXSYS_DONE_POP_CLOSE_CLICK),e.setData({"wxssPop.isAniCloseing":!0}),e.$setTimeout(function(){e.setData({"wxssPop.show":!1,"wxssPop.isAniCloseing":!1})},600)},getWxssBanner:function(){return(0,e.getWxssBanner)()}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/wxss-pop/wxss-pop.js'});require("pages/pay_second/done/components/wxss-pop/wxss-pop.js");$gwx21_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_6 || [];
function gz$gwx21_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[7],[3,'initLoading']])
Z([3,'onNavBarInit'])
Z([[7],[3,'navBarData']])
Z([3,'onClickClose'])
Z([3,'doneToast'])
Z([[7],[3,'rewardResult']])
Z([[7],[3,'isShowOrderReward']])
Z([3,'handleCloseOrderReward'])
Z([[7],[3,'rewardData']])
Z([[7],[3,'orderRewardTrackParams']])
Z([[7],[3,'options']])
Z([a,[3,'wrap '],[[2,'?:'],[[2,'=='],[[7],[3,'isFirst']],[1,true]],[1,'noScrolling'],[1,'']]])
Z([[2,'=='],[[7],[3,'initLoading']],[1,'fullpage']])
Z([a,[3,'position:relative; top: '],[[7],[3,'navHeight']],[3,'px']])
Z([[2,'=='],[[6],[[7],[3,'options']],[3,'pageType']],[1,'ad']])
Z([3,'eventAd'])
Z(z[14])
Z([3,'onDoneEvent'])
Z(z[17][2])
Z(z[14])
Z([[7],[3,'guessProps']])
Z(z[24])
Z(z[17][2])
Z([[2,'=='],[[7],[3,'isDetailApi']],[1,true]])
Z([3,'onLittleHornDisplay'])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_6=true;
var x=['./pages/pay_second/done/done.wxml','../../../common/toast/toast.wxml','../components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_6_1()
var fYB=e_[x[0]].i
_ai(fYB,x[1],e_,x[0],1,1)
var o4B=_v()
_(r,o4B)
var l5B=_oz(z,1,e,s,gg)
var a6B=_gd(x[0],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[0],2,14)
_ai(fYB,x[2],e_,x[0],3,2)
var e8B=_v()
_(r,e8B)
var b9B=_oz(z,3,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],4,14)
var cZB=_v()
_(r,cZB)
if(_oz(z,4,e,s,gg)){cZB.wxVkey=1
}
var oBC=_mz(z,'nav-bar',['bindgetnavinfo',5,'navBarData',1],[],e,s,gg)
_(r,oBC)
var fCC=_mz(z,'done-buyfirst-toast',['bind:onClickClose',7,'id',1,'rewardResult',2],[],e,s,gg)
_(r,fCC)
var h1B=_v()
_(r,h1B)
if(_oz(z,10,e,s,gg)){h1B.wxVkey=1
var cDC=_mz(z,'done-orderreward-toast',['bind:onCloseOrderReward',11,'rewardData',1,'trackParams',2],[],e,s,gg)
_(h1B,cDC)
}
var o2B=_v()
_(r,o2B)
if(_oz(z,14,e,s,gg)){o2B.wxVkey=1
var hEC=_mz(z,'view',['class',15,'hidden',1,'style',2],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,18,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'done-ad',['bind:eventAd',19,'options',1],[],e,s,gg)
_(oFC,cGC)
}
else{oFC.wxVkey=2
var lIC=_mz(z,'done-common',['bind:event',21,'navHeight',1,'options',2],[],e,s,gg)
_(oFC,lIC)
var oHC=_v()
_(oFC,oHC)
if(_oz(z,24,e,s,gg)){oHC.wxVkey=1
var aJC=_n('recommend')
_rz(z,aJC,'extraProps',25,e,s,gg)
_(oHC,aJC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
}
oFC.wxXCkey=1
oFC.wxXCkey=3
oFC.wxXCkey=3
_(o2B,hEC)
}
var tKC=_n('add-jdxcx')
_rz(z,tKC,'navHeight',26,e,s,gg)
_(r,tKC)
var c3B=_v()
_(r,c3B)
if(_oz(z,27,e,s,gg)){c3B.wxVkey=1
var eLC=_mz(z,'little-horn',['bindLittleHornDisplay',28,'id',1,'littleHornData',2],[],e,s,gg)
_(c3B,eLC)
}
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
c3B.wxXCkey=3
fYB.pop()
fYB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/done.wxml'] = [$gwx21_XC_6, './pages/pay_second/done/done.wxml'];else __wxAppCode__['pages/pay_second/done/done.wxml'] = $gwx21_XC_6( './pages/pay_second/done/done.wxml' );
	;__wxRoute = "pages/pay_second/done/done";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/done.js";define("pages/pay_second/done/done.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../common/base-page"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../common/report")),a=require("../common/inforeport"),o=require("./ptags"),i=require("../../common-components/pay-done/helper");(0,t.basePayPage)({data:{isDetailApi:!1,isFirst:!1,rewardResult:{},rewardData:{},isShowOrderReward:!1,orderRewardTrackParams:{},initLoading:!1,opt:{},navHeight:0,navBarData:{},littleHornData:{categoryId:"",pageKey:"done",isHideLittleHorn:!0}},g:{bottomDisTop:50},onLaunch:function(t){console.log(t,1212,"onLaunch")},onClickClose:function(t){console.log(t,"ee1"),0==t.detail&&this.setData({isFirst:!1})},handleCloseOrderReward:function(t){console.log("on Close Order Reward",t),this.setData({isShowOrderReward:!1})},onLoad:function(t){(t=t||{}).pageType=t.type||"normal",this.options=t||{};var n={pageKey:"pay_done",title:"购买完成"},r={options:t,navBarData:n,"littleHornData.isHideLittleHorn":!1};"ad"==t.pageType&&(n.pageKey="",n.capsuleType="miniReturn"),this.setData(r),console.log(this.proxy,"doneindex"),(0,a.reportOrderType)(t),"1"==t.showPtag&&e.setDebug(!0),e.addPtagExposure(o.PtagConstants.PAGE_EXPOSURE,{type:t.pageType,orderType:t.orderType}),(0,i.attachShow)({page:this})},onShow:function(){console.log(this.data.isFirst,"isFirstshow"),1==this.data.isFirst&&(this.setData({isFirst:!1}),this.selectComponent("#doneToast").onClickClose())},onNavBarInit:function(t){var e=t.detail||{},a=e.navHeight,o=e.mainContentHeight;a=a||0,this.setData({navHeight:a,mainContentHeight:o})},onPageScroll:function(t){var e=this.selectComponent("#little-horn");e&&e.onPageScroll(t)},eventAd:function(t){console.log(t,"eeeeeea"),t.detail&&this.setData({isDetailApi:!0,"littleHornData.categoryId":t.detail||""})},onDoneEvent:function(t){var e=t.detail,a=e.options,o=e.type,i=a;a=a||{},"guess"==o?this.setData({guessProps:a}):"proxy"==o?this.proxy=a:"done-config"==o?(a.navbar_color&&(a.navbar_color=a.navbar_color.includes(",")?"rgb("+a.navbar_color+")":a.navbar_color),this.proxy.doneConfig=a,this.setData({doneConfig:a})):"nodeInfo"==o?this.setData({payInfoHeight:a.height||""}):"loading"==o?this.showLoading(i):"title"==o&&this.setData({title:a.title||""}),console.log(this,"首购");var n=this.proxy.state;if(1==n.isDetailApi&&this.setData({isDetailApi:!0,"littleHornData.categoryId":n.cid3s?n.cid3s:""}),n.anyOrderReward&&this.setData({rewardData:n.anyOrderReward,isShowOrderReward:!0,orderRewardTrackParams:{redbag:n.anyOrderReward.discount,button_clerk:n.anyOrderReward.buttonName,skuid:n.skuList.join(",")}}),n.rewardResult&&1==n.rewardResult.rewardIdent){var r=n.rewardResult,s={jumpOutLink:r.jumpOutLink,jumpOutHint:r.jumpOutHint,discount:r.discount,type:r.type,rewardIdent:r.rewardIdent};this.setData({rewardResult:s,isFirst:!0})}else this.setData({isFirst:!1})},navBarStyle:function(){var t=this.get("proxy.doneConfig.navbar_color"),e=this.get("proxy.doneConfig.bg_banner");return[t&&"color:"+t,e&&"background-image: "+e].filter(function(t){return t}).join(";")},onReachBottom:function(){},showLoading:function(t){var e=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.$clearTimeout(this._loading),this.setData({initLoading:t}),t&&a&&(this._loading=this.$setTimeout(function(){e.setData({initLoading:!1})},8e3))},onLittleHornDisplay:function(t){var e=(t.detail||{}).isShow;this.setData({"littleHornData.isHideLittleHorn":!e})}},{ftPageName:"done",ftModuleName:"index",ftIgnoreFun:[]});
},{isPage:true,isComponent:true,currentFile:'pages/pay_second/done/done.js'});require("pages/pay_second/done/done.js");$gwx21_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_7 || [];
function gz$gwx21_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'showLoading']])
Z([[7],[3,'showResultPage']])
Z([3,'result_wapper'])
Z([a,[3,'background:url('],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'resutlInfo']],[3,'showType']],[1,2]],[[6],[[7],[3,'resutlInfo']],[3,'mdBgImg']],[[6],[[7],[3,'resutlInfo']],[3,'bgImg']]],[3,');background-repeat:no-repeat;background-size:cover;background-position:center center;']])
Z([a,[3,'result_inner '],[[2,'?:'],[[7],[3,'isIpx']],[1,'ipx_fix'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'resutlInfo']],[3,'showType']],[1,1]])
Z([3,'msg'])
Z([[2,'&&'],[[6],[[7],[3,'ppmsData']],[3,'okHasPriceText']],[[6],[[7],[3,'ppmsData']],[3,'priceText']]])
Z([3,'text'])
Z([[6],[[7],[3,'ppmsData']],[3,'okDesc']])
Z([[7],[3,'index']])
Z([[7],[3,'text']])
Z([[6],[[7],[3,'ppmsData']],[3,'okTips']])
Z([[2,'=='],[[6],[[7],[3,'resutlInfo']],[3,'showType']],[1,2]])
Z([3,'md_msg_box'])
Z([a,z[5][1],[[6],[[7],[3,'resutlInfo']],[3,'mdBgImg_card3']],z[5][3]])
Z([[6],[[7],[3,'ppmsData']],[3,'mdDesc2']])
Z([[6],[[7],[3,'ppmsData']],[3,'mdTips']])
Z(z[10])
Z([[6],[[7],[3,'ppmsData']],[3,'errDesc']])
Z(z[12])
Z(z[13])
Z(z[15])
Z([[7],[3,'showPicPage']])
Z([[7],[3,'showPicPageBtn']])
Z([[7],[3,'ruleAlertShow']])
Z([[6],[[7],[3,'ppmsData']],[3,'rule']])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'title']])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'list']])
Z(z[12])
Z(z[13])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_7=true;
var x=['./pages/pay_second/payGift/index.wxml','../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_7_1()
var oNC=e_[x[0]].i
_ai(oNC,x[1],e_,x[0],1,1)
var oTC=_v()
_(r,oTC)
var cUC=_oz(z,1,e,s,gg)
var oVC=_gd(x[0],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[0],2,14)
var xOC=_v()
_(r,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(r,oPC)
if(_oz(z,3,e,s,gg)){oPC.wxVkey=1
var aXC=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',6,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,7,e,s,gg)){b1C.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',8,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,9,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_v()
_(c9C,lAD)
if(_oz(z,13,o8C,h7C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
return c9C
}
f5C.wxXCkey=2
_2z(z,11,c6C,e,s,gg,f5C,'text','index','{{ index }}')
o4C.wxXCkey=1
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,14,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
}
else if(_oz(z,15,e,s,gg)){b1C.wxVkey=2
var aBD=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,18,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,19,e,s,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(b1C,aBD)
}
else{b1C.wxVkey=3
var bED=_v()
_(b1C,bED)
var oFD=function(oHD,xGD,fID,gg){
var hKD=_v()
_(fID,hKD)
if(_oz(z,23,oHD,xGD,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
return fID
}
bED.wxXCkey=2
_2z(z,21,oFD,e,s,gg,bED,'text','index','{{ index }}')
}
b1C.wxXCkey=1
_(aXC,eZC)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,24,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(oPC,aXC)
}
var fQC=_v()
_(r,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var oLD=_v()
_(fQC,oLD)
if(_oz(z,26,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
}
var cRC=_v()
_(r,cRC)
if(_oz(z,27,e,s,gg)){cRC.wxVkey=1
var cMD=_v()
_(cRC,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_v()
_(tQD,bSD)
if(_oz(z,30,aPD,lOD,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(tQD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_v()
_(cXD,oZD)
if(_oz(z,34,fWD,oVD,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
return cXD
}
oTD.wxXCkey=2
_2z(z,32,xUD,aPD,lOD,gg,oTD,'text','index','{{ index }}')
bSD.wxXCkey=1
return tQD
}
cMD.wxXCkey=2
_2z(z,28,oND,e,s,gg,cMD,'item','index','{{ index }}')
}
var hSC=_v()
_(r,hSC)
if(_oz(z,35,e,s,gg)){hSC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
fQC.wxXCkey=1
cRC.wxXCkey=1
hSC.wxXCkey=1
oNC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/payGift/index.wxml'] = [$gwx21_XC_7, './pages/pay_second/payGift/index.wxml'];else __wxAppCode__['pages/pay_second/payGift/index.wxml'] = $gwx21_XC_7( './pages/pay_second/payGift/index.wxml' );
	;__wxRoute = "pages/pay_second/payGift/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/payGift/index.js";define("pages/pay_second/payGift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}var t=function(){function e(e,t){var a=[],r=!0,s=!1,n=void 0;try{for(var o,i=e[Symbol.iterator]();!(r=(o=i.next()).done)&&(a.push(o.value),!t||a.length!==t);r=!0);}catch(e){s=!0,n=e}finally{try{!r&&i.return&&i.return()}finally{if(s)throw n}}return a}return function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=e(require("../../../common/fe_helper.js")),r=e(require("../../../common/user_info.js")),s=require("../../../common/request/request.js"),n=e(require("../common/pay_request")),o=require("checkSetting.js"),i=e(require("../common/report")),l=require("../../../common/utils"),d=require("../common/base-page"),g=require("@base/function"),h=require("@base/url"),u=require("../../../config-api"),p=function(e){return(0,h.forceHttps)((0,h.getImgUrl)(e))},c=getApp(),m={};m.WXSYS_HONGBAO_OK_SHARE_CLICK="7577.1.1",m.WXSYS_HONGBAO_OK_SHARE_APP_CLICK="7577.1.9",m.WXSYS_HONGBAO_ERR_BACK_CLICK="7577.1.2",m.WXSYS_HONGBAO_RULE_CLICK="7577.1.5",m.WXSYS_HONGBAO_SAVE_IMG_CLICK="7577.1.3",m.WXSYS_HONGBAO_SHARE_BACK_CLICK="7577.1.4",m.WXSYS_HONGBAO_OK_EXPOSURE="7577.1.6",m.WXSYS_HONGBAO_ERR_EXPOSURE="7577.1.7",m.WXSYS_HONGBAO_SHARE_EXPOSURE="7577.1.8",m.WXSYS_HONGBAO_MD_EXPOSURE="7577.1.16",m.WXSYS_HONGBAO_MD_SHARE_CLICK="7577.1.13",m.WXSYS_HONGBAO_MD_SHARE_APP_CLICK="7577.1.14",m.WXSYS_HONGBAO_MD_SAVE_IMG_CLICK="7577.1.15";var f=c.systemInfo.model.toLowerCase().indexOf("iphone x")>-1,_={data:{showLoading:!0,showResultPage:!1,isIpx:f,resutlInfo:{showType:3,user_img:"",bgImg:"",bgImg_ok:"",bgImg_err:"",bonusValue:"",money:""},showPicPage:!1,showPicPageBtn:!1,canvasType:"new",ruleAlertShow:!1,dh:"100%",dw:"100%",ppmsData:{}},g:{defaultUserImg:"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t21010/260/722390835/2813/d1060df5/5b167ea7N7a9a0f05.png",defaultBaseBgImg_ipx:"https://img11.360buyimg.com/jdphoto/s1125x2432_jfs/t20629/359/779920786/204190/2d70b253/5b178f37N6aa55b55.jpg",defaultBaseBgImg:"https://img11.360buyimg.com/jdphoto/s750x1204_jfs/t20662/245/753907063/112167/55935c09/5b1787afN145a55b6.png",defaultBaseOkBgImg:"http://img10.360buyimg.com/jdphoto/jfs/t21607/170/803551846/55549/55bdad99/5b18a87aN15d95db5.png",defaultBaseErrBgImg:"http://img14.360buyimg.com/jdphoto/jfs/t20956/155/784106664/69677/cfa3acc7/5b18a8a5Nd5cb80f5.png",defaultShareBgImg:"https://img10.360buyimg.com/jdphoto/jfs/t22129/200/774253234/151804/a987570b/5b17875cN02b0fd1f.png",avatarUrl:"",nickName:"",shareCanvas:null},onLoad:function(e){if("1"!=(e=e||{}).redirect){var a=this;a.onPicSave=(0,g.throttle)(a.onPicSave,500);var s=r.gUserData(),n=s.avatarUrl,o=s.nickName,i=s.wxNickName;a.g.avatarUrl=p(n?n:this.g.defaultUserImg),a.g.nickName=o||i,Promise.all([a.getOrderBonus(e.dealId,e.wxsst),this.getPpmsData()]).then(function(e){var r=t(e,2),s=r[0],n=r[1];a.showResult(s.isOk,s.bonusValue,s.bonusType,n)}),wx.hideShareMenu()}else this.$goto("/pages/h5/index",{url:decodeURIComponent(e.url)},"redirectTo")},onUnload:function(){},onShareAppMessage:function(e){e.from;var t=(0,h.addUrlParam)(this.data.ppmsData.shareAppPath.replace(/^(https?:)?\/\//i,"https://"),{avatarUrl:this.g.avatarUrl,bonusValue:this.data.resutlInfo.bonusValue});return{title:(this.data.ppmsData.shareAppTitle||"京东购物").replace("{{price}}",this.data.resutlInfo.money||""),path:this.data.ppmsData.shareAppPath?"/pages/pay_second/payGift/index?redirect=1&url="+encodeURIComponent(t):(0,u.getHomePage)(),imageUrl:this.data.ppmsData.shareAppImageUrl||""}},getPpmsData:function(){return new Promise(function(e,t){s.request.get("https://wq.360buyimg.com/data/ppms/js/ppms.pagev34498.jsonp").then(function(t){if(t&&t.body&&t.body.data&&t.body.data.length>0){for(var r={},s=a.getServerTime(),n=0,o=t.body.data.length;n<o;n++){var i=t.body.data[n];if(!(i.startTime&&+new Date((i.startTime||"").replace(/-/g,"/"))>s)&&!(i.endTime&&+new Date((i.endTime||"").replace(/-/g,"/"))<s)){r=i;break}}r.ruleTitle=t.body.data[0].ruleTitle||"",r.rule=t.body.data[0].rule||"",e(r)}else e({})},function(t){e({})})})},getOrderBonus:function(e,t){var a={dealId:e||"",appid:getApp().appId,token:t||""};return new Promise(function(e,t){n.get("https://wq.jd.com/wxpaymkt/GetOrderBonus",a,{success:function(t){e(0==t.errcode&&t.data&&t.data.bonusValue>0?{isOk:!0,bonusValue:t.data.bonusValue,bonusType:t.data.bonusType}:{isOk:!1,bonusValue:0,bonusType:0})},fail:function(t){e({isOk:!1,bonusValue:0,bonusType:0})}})})},showResult:function(e,t,a,r){var s=3;e&&(s=2==a?2:1);for(var n=r.priceTextList||[],o=[],l=[],d=0,g=n.length;d<g;d++){var h=n[d];"-1"==h.price?l.push(h.text):t==h.price&&o.push(h.text)}var c=(o=o.length>0?o:l).length>0?o[Math.floor(Math.random()*o.length)]:"",_=r.okTitle||"恭喜你",I=p(f?r.baseBgImg_ipx||this.g.defaultBaseBgImg_ipx:r.baseBgImg||this.g.defaultBaseBgImg),S=p(r.baseOkBgImg||this.g.defaultBaseOkBgImg),b=p(r.baseErrBgImg||this.g.defaultBaseErrBgImg),O=p(f?r.baseMdBgImg_ipx||this.g.defaultBaseBgImg_ipx:r.baseMdBgImg||this.g.defaultBaseBgImg),A=p(r.baseMdBgImg_card1),B=p(r.baseMdBgImg_card2),w=p(r.baseMdBgImg_card3),P=p(r.baseMdBgImg_btn);this.setData({showLoading:!1,showResultPage:!0,"resutlInfo.showType":s,"resutlInfo.user_img":this.g.avatarUrl,"resutlInfo.bonusValue":t,"resutlInfo.money":parseFloat(t/100).toFixed(2)||"0.00","resutlInfo.bgImg":I,"resutlInfo.bgImg_ok":S,"resutlInfo.bgImg_err":b,"resutlInfo.mdBgImg":O,"resutlInfo.mdBgImg_card1":A,"resutlInfo.mdBgImg_card2":B,"resutlInfo.mdBgImg_card3":w,"resutlInfo.mdBgImg_btn":P,ppmsData:{style:r.style||"1",okTitle:_.replace("{{priceText}}",""),okHasPriceText:-1!=_.indexOf("{{priceText}}"),okDesc:(r.okDesc||"获得微信搜一搜购物返现红包").split("<br>"),okTips:r.okTips||"",mdTitle:r.mdTitle||"恭喜你",mdDesc1:r.mdDesc1||"获得微信搜一搜购物返现红包",mdDesc2:r.mdDesc2||"",mdTips:r.mdTips||"",errTitle:r.errTitle||"很抱歉",errDesc:(r.errDesc||"本次没有领取到红包<br>下次再来哦").split("<br>"),errPath:r.errPath||(0,u.getHomePage)(),shareDesc:(2==s?r.shareMdDesc:r.shareDesc)||"在微信搜一搜购物领到了现金红包",shareDesc2:(2==s?r.shareMdDesc2:r.shareDesc2)||"",shareTips:(2==s?r.shareMdTips:r.shareTips)||"",shareBgImg:(2==s?r.shareMdBgImg:r.shareBgImg)||this.g.defaultShareBgImg,shareQCode:r.shareQCode||"",shareSuccessDesc:r.shareSuccessDesc||"成功保存到本地，快去朋友圈秀一下吧",shareAppTitle:r.shareAppTitle||"",shareAppPath:r.shareAppPath||"",shareAppImageUrl:r.shareAppImageUrl||"",priceText:c,ruleTitle:r.ruleTitle||"",rule:this.splitRuleContent(r.rule||"获取数据失败")}}),1==s?i.addPtagExposure(m.WXSYS_HONGBAO_OK_EXPOSURE):2==s?i.addPtagExposure(m.WXSYS_HONGBAO_MD_EXPOSURE):i.addPtagExposure(m.WXSYS_HONGBAO_ERR_EXPOSURE)},splitRuleContent:function(e){for(var t=[],a=e.split("<$1>"),r=0,s=a.length;r<s;r++){var n=a[r].split("<$2>"),o="",i=[];2==n.length?(o=n[0],i=n[1].split("<$3>")):i=n[0].split("<$3>"),t.push({title:o,list:i})}return t},onRuleTap:function(e){this.setData({ruleAlertShow:!0}),i.addPtag(m.WXSYS_HONGBAO_RULE_CLICK)},onRuleCloseBtnTap:function(e){this.setData({ruleAlertShow:!1})},onShareAppBtnTap:function(e){i.addPtag(m.WXSYS_HONGBAO_OK_SHARE_APP_CLICK);var t=this.data.resutlInfo;1==t.showType?i.addPtag(m.WXSYS_HONGBAO_OK_SHARE_APP_CLICK):2==t.showType&&i.addPtag(m.WXSYS_HONGBAO_MD_SHARE_APP_CLICK)},onShareBtnTap:function(e){var t=wx.getSystemInfoSync().SDKVersion;if((0,l.compareVersion)(t,"2.9.0")<0)return console.log("old version",t),void wx.showModal({title:"提示",content:"请截屏后分享到微信朋友圈"});this.setData({showLoading:!0}),this.draw();var a=this.data.resutlInfo;1==a.showType?i.addPtag(m.WXSYS_HONGBAO_OK_SHARE_CLICK):2==a.showType&&i.addPtag(m.WXSYS_HONGBAO_MD_SHARE_CLICK)},onShopingBtnTap:function(e){var t=e.currentTarget.dataset.from;"err"==t?i.addPtag(m.WXSYS_HONGBAO_ERR_BACK_CLICK):"share"==t&&i.addPtag(m.WXSYS_HONGBAO_SHARE_BACK_CLICK),this.$goto(this.data.ppmsData.errPath,"redirectTo")},draw:function(){var e=this.data.ppmsData,t={bg:e.shareBgImg?p(e.shareBgImg).replace(/(\/\/img)\d{1,2}(\.360buyimg\.com)/,"$110$2").replace(/^(https?:)?\/\//i,"https://").replace(".webp",""):"",qCode:e.shareQCode?p(e.shareQCode).replace(/(\/\/img)\d{1,2}(\.360buyimg\.com)/,"$110$2").replace(/^(https?:)?\/\//i,"https://").replace(".webp",""):"",userAvatar:this.g.avatarUrl.replace(/(\/\/img)\d{1,2}(\.360buyimg\.com)/,"$110$2").replace(/^(https?:)?\/\//i,"https://")},a=wx.getSystemInfoSync().windowWidth-100,r=Math.round(a/(750/1334));this.draw4New(t,{beseW:750,beseH:1334,dw:a,dh:r})},draw4New:function(e,a){var r=this,s=a.beseW,n=a.beseH,o=a.dw,i=a.dh;this.setData({dh:i+"px",dw:o+"px",canvasType:"new",showPicPage:!0},function(){wx.createSelectorQuery().select("#shareImage").fields({node:!0,size:!0}).exec(function(a){console.log(a),r.g.shareCanvas=a[0].node;var l=r.g.shareCanvas.getContext("2d"),d=wx.getSystemInfoSync().pixelRatio;r.g.shareCanvas.width=a[0].width*d,r.g.shareCanvas.height=a[0].height*d,console.log("dpr:",d),l.scale(d,d),Promise.all([r.loadImg(e.bg,r.g.shareCanvas),r.loadImg(e.qCode,r.g.shareCanvas),r.loadImg(e.userAvatar,r.g.shareCanvas)]).then(function(e){var a=t(e,3),d=a[0],g=a[1],h=a[2];r.drawContent(l,d,g,h,s,n,o,i),r.drawEnd()})})})},drawContent:function(e,t,a,r,s,n,o,i){if(t&&e.drawImage(t,0,0,o,i),a){var l=Math.round(180/s*o),d=Math.round(940*i/n),g=Math.round(285*o/s);e.save(),e.drawImage(a,g,d,l,l),e.restore()}var h=Math.round(100/s*o),u=h/2,p=Math.round(325*o/s),c=Math.round(430*i/n);r&&(e.save(),e.arc(p+u,c+u,u,0,2*Math.PI),e.clip(),e.drawImage(r,p,c,h,h),e.restore(),e.save(),e.beginPath(),e.lineWidth=.7,e.strokeStyle="#f39180",e.arc(p+u,c+u,u,0,2*Math.PI),e.stroke(),e.closePath(),e.restore());var m=this.data,f=m.resutlInfo,_=m.ppmsData,I=_.priceText&&-1!=_.shareDesc.indexOf("{{priceText}}"),S=_.shareDesc.replace("{{priceText}}",""),b=Math.round(125*o/s),O=Math.round(580*i/n);if(S&&(e.font=parseInt(o*(32/s))+"px sans-serif",e.fillStyle="#333333",I?(e.textAlign="start",e.fillText(S,b,O)):(e.textAlign="center",e.fillText(S,o/2,O))),I){var A=Math.round(455*o/s),B=Math.round(580*i/n);e.font=parseInt(o*(32/s))+"px sans-serif",e.fillStyle="#e72302",S?(e.textAlign="start",e.fillText(_.priceText,A,B)):(e.textAlign="center",e.fillText(_.priceText,o/2,B))}var w=Math.round(645*i/n);e.font=parseInt(o*(40/s))+"px sans-serif",e.fillStyle="#333333",e.textAlign="center",e.fillText(_.shareDesc2,o/2,w);var P=4==f.money.length?240:5==f.money.length?220:190,v=Math.round(o*P/s),T=Math.round(710*i/n);e.font=parseInt(o*(42/s))+"px sans-serif",e.fillStyle=2==f.showType?"#e72302":"#333333",e.textAlign="start",e.fillText("¥",v,T);var x=Math.round(750*i/n);if(e.font=parseInt(o*(100/s))+"px sans-serif",e.fillStyle=2==f.showType?"#e72302":"#333333",e.textAlign="center",e.fillText(f.money,o/2,x),_.shareTips){var y=Math.round(815*i/n);e.font=parseInt(o*(24/s))+"px sans-serif",e.fillStyle="#aaaaaa",e.textAlign="center",e.fillText(_.shareTips,o/2,y)}},drawEnd:function(){this.setData({showLoading:!1,showResultPage:!1,showPicPage:!0,showPicPageBtn:!0}),i.addPtagExposure(m.WXSYS_HONGBAO_SHARE_EXPOSURE)},loadImg:function(e,t){return new Promise(function(a,r){if(e)if(t){var s=t.createImage();s.onload=function(){a(s)},s.onerror=function(){a("")},s.src=e}else wx.downloadFile({url:e,success:function(e){return a(e.tempFilePath)},fail:function(e){return a("")}});else a("")})},onPicSave:function(e){var t=this.data.ppmsData;wx.canvasToTempFilePath({canvas:this.g.shareCanvas,canvasId:"shareImage",success:function(e){wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:function(e){wx.showToast({title:t.shareSuccessDesc,icon:"none",duration:2e3})},fail:function(e){(0,o.checkSetting)("scope.writePhotosAlbum")}})}});var a=this.data.resutlInfo;1==a.showType?i.addPtag(m.WXSYS_HONGBAO_SAVE_IMG_CLICK):2==a.showType&&i.addPtag(m.WXSYS_HONGBAO_MD_SAVE_IMG_CLICK)}};(0,d.basePayPage)(_);
},{isPage:true,isComponent:true,currentFile:'pages/pay_second/payGift/index.js'});require("pages/pay_second/payGift/index.js");