var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('index/pages/entertainment-center/index',{"navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"recommend-for-entertainment":"plugin://wx4550a456696a513a/recommend-for-entertainment","book-feed":"plugin://wx4550a456696a513a/book-feed"},"componentPlaceholder":{"recommend-for-entertainment":"view","book-feed":"view"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx12();$gwx12_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_0 || [];
function gz$gwx12_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[2,'!'],[[7],[3,'isNoData']]])
Z([3,'gmc-container'])
Z(z[1])
Z([[7],[3,'showLeftBtn']])
Z([[2,'&&'],[[7],[3,'browsingHistoryList']],[[2,'>'],[[6],[[7],[3,'browsingHistoryList']],[3,'length']],[1,3]]])
Z([[7],[3,'browsingHistoryList']])
Z([3,'index'])
Z([3,'onClickCard'])
Z([3,'record browsingHistoryCard'])
Z([[7],[3,'index']])
Z([3,'browsingHistory'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'browsingHistoryList']],[3,'length']],[1,4]],[1,''],[1,'margin-right: 30rpx;']])
Z([[6],[[7],[3,'item']],[3,'pic']])
Z([[2,'&&'],[[7],[3,'popularGamesList']],[[2,'>'],[[6],[[7],[3,'popularGamesList']],[3,'length']],[1,0]]])
Z([[2,'==='],[[7],[3,'horizonKey']],[1,'test1']])
Z([3,'second-game'])
Z([[7],[3,'popularGamesList']])
Z(z[10])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z(z[8])
Z([3,'second-game-row-1 popularGamesCard'])
Z(z[10])
Z([3,'popularGames'])
Z([3,'second-game-top-label'])
Z([3,'https://p0.meituan.net/travelcube/1ce99ceaf99c4a1212dc2549222c4b133706.png'])
Z(z[17])
Z(z[10])
Z([[2,'||'],[[2,'==='],[[7],[3,'index']],[1,1]],[[2,'==='],[[7],[3,'index']],[1,2]]])
Z(z[8])
Z([3,'second-game-row-2 popularGamesCard'])
Z(z[10])
Z(z[23])
Z([a,[3,'background-image: url(\x27'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'https://p0.meituan.net/travelcube/e4d1bcf765004d3b02cf3be1364bd40a115179.png'],[1,'https://p1.meituan.net/travelcube/8e8bcd522037d6188ce46f0a9174452a89677.png']],[3,'\x27)']])
Z(z[24])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'https://p0.meituan.net/travelcube/b82e7c6064b749957f4d9dc5a1db49883950.png'],[1,'https://p1.meituan.net/travelcube/f80afde2045533dd2f42ea890852fce43348.png']])
Z(z[17])
Z(z[10])
Z([[2,'&&'],[[2,'>'],[[7],[3,'index']],[1,2]],[[2,'<'],[[7],[3,'index']],[1,7]]])
Z([[9],[[9],[[8],'horizonKey',[[7],[3,'horizonKey']]],[[8],'index',[[7],[3,'index']]]],[[10],[[7],[3,'item']]]])
Z([3,'standard-game-item'])
Z([[2,'==='],[[7],[3,'horizonKey']],[1,'test2']])
Z([3,'game'])
Z(z[17])
Z(z[10])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z(z[8])
Z([3,'game-item popularGamesCard'])
Z(z[10])
Z(z[23])
Z([3,'bigPicture-game-pic'])
Z([[6],[[7],[3,'item']],[3,'iconPic']])
Z(z[17])
Z(z[10])
Z(z[38])
Z(z[39])
Z(z[40])
Z([3,'hot-game-container'])
Z(z[17])
Z(z[10])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z(z[8])
Z([3,'big-pic-item-container popularGamesCard'])
Z(z[10])
Z(z[23])
Z([3,'big-pic-cover'])
Z([3,'scaleToFill'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'buttonDesc']])
Z([[2,'>='],[[6],[[7],[3,'popularGamesList']],[3,'length']],[1,6]])
Z(z[17])
Z(z[7])
Z([[2,'&&'],[[2,'>='],[[7],[3,'index']],[1,2]],[[2,'<'],[[7],[3,'index']],[1,6]]])
Z(z[8])
Z([3,'small-pic-item-container popularGamesCard'])
Z(z[10])
Z(z[23])
Z([3,'small-pic-cover'])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'compType']],[1,'game']],[[7],[3,'otherActivityList']]],[[2,'>'],[[6],[[7],[3,'otherActivityList']],[3,'length']],[1,0]]])
Z([[7],[3,'otherActivityList']])
Z(z[7])
Z(z[8])
Z([3,'banner otherActivityCard'])
Z(z[10])
Z([3,'otherActivity'])
Z(z[13])
Z([[2,'==='],[[7],[3,'compType']],[1,'novel']])
Z([3,'novel-container'])
Z([[2,'?:'],[[7],[3,'isNoData']],[1,'height: 0px;overflow:hidden;'],[1,'']])
Z([3,'noDataFunc'])
Z([[7],[3,'pageSource']])
Z([[7],[3,'refreshTag']])
Z(z[90])
Z([[7],[3,'loadMoreTag']])
Z(z[91])
Z(z[92])
Z([[7],[3,'isNoData']])
Z([3,'empty-img'])
Z([3,'https://p0.meituan.net/travelcube/37849e6e7f25cae772fcf2b8e5e4a80e47606.png@480w_420h_80q'])
Z(z[40])
Z(z[8])
Z([3,'standard-game-item popularGamesCard'])
Z(z[10])
Z(z[23])
Z([[2,'?:'],[[2,'==='],[[7],[3,'horizonKey']],[1,'test1']],[1,'margin-bottom: 30rpx;'],[1,'margin-bottom: 40rpx;']])
Z([3,'standard-game-img'])
Z([[7],[3,'iconPic']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_0=true;
var x=['./index/pages/entertainment-center/index.wxml'];d_[x[0]]={}
d_[x[0]]["standard-game-item"]=function(e,s,r,gg){
var z=gz$gwx12_XC_0_1()
var b=x[0]+':standard-game-item'
r.wxVkey=b
gg.f=$gdc(f_["./index/pages/entertainment-center/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',101,'class',1,'data-index',2,'data-type',3,'style',4],[],e,s,gg)
var xC=_mz(z,'image',['class',106,'src',1],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,5,e,s,gg)){cI.wxVkey=1
var aL=_v()
_(cI,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',8,'class',1,'data-index',2,'data-type',3,'style',4],[],bO,eN,gg)
var fS=_n('image')
_rz(z,fS,'src',13,bO,eN,gg)
_(oR,fS)
_(oP,oR)
return oP
}
aL.wxXCkey=4
_2z(z,6,tM,e,s,gg,aL,'item','index','index')
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,14,e,s,gg)){oJ.wxVkey=1
var cT=_v()
_(oJ,cT)
if(_oz(z,15,e,s,gg)){cT.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',16,e,s,gg)
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,19,lY,oX,gg)){e2.wxVkey=1
var b3=_mz(z,'view',['bindtap',20,'class',1,'data-index',2,'data-type',3],[],lY,oX,gg)
var o4=_mz(z,'image',['class',24,'src',1],[],lY,oX,gg)
_(b3,o4)
_(e2,b3)
}
e2.wxXCkey=1
e2.wxXCkey=3
return aZ
}
oV.wxXCkey=4
_2z(z,17,cW,e,s,gg,oV,'item','index','{{index}}')
var x5=_v()
_(hU,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_v()
_(h9,cAB)
if(_oz(z,28,c8,f7,gg)){cAB.wxVkey=1
var oBB=_mz(z,'view',['bindtap',29,'class',1,'data-index',2,'data-type',3,'style',4],[],c8,f7,gg)
var lCB=_mz(z,'image',['class',34,'src',1],[],c8,f7,gg)
_(oBB,lCB)
_(cAB,oBB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
return h9
}
x5.wxXCkey=4
_2z(z,26,o6,e,s,gg,x5,'item','index','{{index}}')
_(cT,hU)
var aDB=_v()
_(cT,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,38,bGB,eFB,gg)){oJB.wxVkey=1
var fKB=_v()
_(oJB,fKB)
var cLB=_oz(z,40,bGB,eFB,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,39,bGB,eFB,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],1,3361)
}
oJB.wxXCkey=1
return oHB
}
aDB.wxXCkey=2
_2z(z,36,tEB,e,s,gg,aDB,'item','index','{{index}}')
}
else if(_oz(z,41,e,s,gg)){cT.wxVkey=2
var cOB=_n('view')
_rz(z,cOB,'class',42,e,s,gg)
var oPB=_v()
_(cOB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_v()
_(eTB,oVB)
if(_oz(z,45,tSB,aRB,gg)){oVB.wxVkey=1
var xWB=_mz(z,'view',['bindtap',46,'class',1,'data-index',2,'data-type',3],[],tSB,aRB,gg)
var oXB=_mz(z,'image',['class',50,'src',1],[],tSB,aRB,gg)
_(xWB,oXB)
_(oVB,xWB)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
return eTB
}
oPB.wxXCkey=4
_2z(z,43,lQB,e,s,gg,oPB,'item','index','{{index}}')
var fYB=_v()
_(cOB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,54,o2B,h1B,gg)){l5B.wxVkey=1
var a6B=_v()
_(l5B,a6B)
var t7B=_oz(z,56,o2B,h1B,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,55,o2B,h1B,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],1,4315)
}
l5B.wxXCkey=1
return c3B
}
fYB.wxXCkey=2
_2z(z,52,cZB,e,s,gg,fYB,'item','index','{{index}}')
_(cT,cOB)
}
else{cT.wxVkey=3
var o0B=_n('view')
_rz(z,o0B,'class',57,e,s,gg)
var oBC=_v()
_(o0B,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_v()
_(oFC,oHC)
if(_oz(z,60,hEC,cDC,gg)){oHC.wxVkey=1
var lIC=_mz(z,'view',['bindtap',61,'class',1,'data-index',2,'data-type',3],[],hEC,cDC,gg)
var tKC=_mz(z,'image',['class',65,'mode',1,'src',2],[],hEC,cDC,gg)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,68,hEC,cDC,gg)){aJC.wxVkey=1
}
aJC.wxXCkey=1
_(oHC,lIC)
}
oHC.wxXCkey=1
oHC.wxXCkey=3
return oFC
}
oBC.wxXCkey=4
_2z(z,58,fCC,e,s,gg,oBC,'item','index','{{index}}')
var xAC=_v()
_(o0B,xAC)
if(_oz(z,69,e,s,gg)){xAC.wxVkey=1
var eLC=_v()
_(xAC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_v()
_(oPC,cRC)
if(_oz(z,72,xOC,oNC,gg)){cRC.wxVkey=1
var hSC=_mz(z,'view',['bindtap',73,'class',1,'data-index',2,'data-type',3],[],xOC,oNC,gg)
var oTC=_mz(z,'image',['class',77,'src',1],[],xOC,oNC,gg)
_(hSC,oTC)
_(cRC,hSC)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
return oPC
}
eLC.wxXCkey=4
_2z(z,70,bMC,e,s,gg,eLC,'item','index','index')
}
xAC.wxXCkey=1
xAC.wxXCkey=3
_(cT,o0B)
}
cT.wxXCkey=1
cT.wxXCkey=3
cT.wxXCkey=3
cT.wxXCkey=3
}
var lK=_v()
_(cF,lK)
if(_oz(z,79,e,s,gg)){lK.wxVkey=1
var cUC=_v()
_(lK,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['bindtap',82,'class',1,'data-index',2,'data-type',3],[],aXC,lWC,gg)
var o2C=_n('image')
_rz(z,o2C,'src',86,aXC,lWC,gg)
_(b1C,o2C)
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=4
_2z(z,80,oVC,e,s,gg,cUC,'item','index','index')
}
oH.wxXCkey=1
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
}
var hG=_v()
_(fE,hG)
if(_oz(z,87,e,s,gg)){hG.wxVkey=1
var x3C=_mz(z,'view',['class',88,'style',1],[],e,s,gg)
var o4C=_mz(z,'recommend-for-entertainment',['bind:noDataFunc',90,'pageSource',1,'refreshTag',2],[],e,s,gg)
_(x3C,o4C)
var f5C=_mz(z,'book-feed',['bind:noDataFunc',93,'loadMoreTag',1,'pageSource',2,'refreshTag',3],[],e,s,gg)
_(x3C,f5C)
_(hG,x3C)
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(oB,fE)
var oD=_v()
_(oB,oD)
if(_oz(z,97,e,s,gg)){oD.wxVkey=1
var c6C=_mz(z,'image',['class',98,'src',1],[],e,s,gg)
_(oD,c6C)
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/entertainment-center/index.wxml'] = [$gwx12_XC_0, './index/pages/entertainment-center/index.wxml'];else __wxAppCode__['index/pages/entertainment-center/index.wxml'] = $gwx12_XC_0( './index/pages/entertainment-center/index.wxml' );
	;__wxRoute = "index/pages/entertainment-center/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/entertainment-center/index.js";define("index/pages/entertainment-center/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=e(require("../../../utils/pt-report.js")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s="c_group_wu1v12es",c={browsingHistory:"w780q1u9",popularGames:"lhv93csl",otherActivity:"kdsj3mel"},p={cid:s,category:"group"},u=[{key:"entertainment_center_browsing_history_render",type:"render"},{key:"entertainment_center_popular_games_render",type:"render"},{key:"entertainment_center_other_activity_render",type:"render"}],l={browsingHistory:{reportKey:"browsing_history",maxLimit:10},popularGames:{reportKey:"popular_games",maxLimit:7},otherActivity:{reportKey:"other_activity",maxLimit:-1}};n({data:{loadMoreTag:0,refreshTag:0,compType:"",statusBarHeight:20,navBarHeight:44,totalHeight:64,showLeftBtn:!0,navBg:"rgba(255,255,255,0)",browsingHistoryTitle:"最近浏览",browsingHistoryList:[],popularGamesTitle:"热门游戏",popularGamesList:[],otherActivityTitle:"热门活动",otherActivityList:[],pageSource:"",isNoData:!1,horizonKey:"control"},onLoad:function(e){var t=this,i=(e||{}).page_source,r=void 0===i?"":i;this.page_source=r,this.setData({pageSource:r}),o.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.hasLogin=!0,this.renderTimer=setTimeout((function(){t.checkPageDataState()}),8e3),this.init()},onShow:function(){var e=getApp().globalData,t=e.token,i=e.openId;t&&!this.hasLogin&&(this.getBrowsingHistory(t),this.getHotModulesData(t,i)),this.hasLogin=!!t,this.report("pv","",{custom:{page_source:this.page_source}})},onHide:function(){a.pageHideReduce()},onUnload:function(){var e=this;["browsingHistoryObserver","popularGamesObserver","otherActivityObserver"].map((function(t){e[t]&&e[t].disconnect(),e[t]=null})),a.pageHideReduce(),this.renderTimer&&clearTimeout(this.renderTimer),this.renderTimer=null},onPageScroll:function(e){var t=this,i=e.scrollTop;if(!this.timer){this.timer=setTimeout((function(){clearTimeout(t.timer),t.timer=null}),20);var r=this.data.totalHeight;if(!(i>r&&1===this.opacity)){if(i<10){if(!(this.opacity>0))return;this.opacity=0}else this.opacity=i>r?1:i/r;var a="rgba(255,255,255,".concat(this.opacity,")");this.setData({navBg:a})}}},onReachBottom:function(){this.setData({loadMoreTag:Date.now()})},onPullDownRefresh:function(){this.refreshPageData(),o.stopPullDownRefresh()},onShareAppMessage:function(){return{}},init:function(){var e=getApp(),t=e&&e.globalData&&e.globalData.sysInfo||o.getSystemInfoSync()||{},i=t.system,r=void 0===i?"":i,n=t.statusBarHeight,s=void 0===n?20:n,c=t.SDKVersion,p=void 0===c?"2.11.2":c,l=r.includes("iOS")?44:48,h=this.compareVersion(p,"2.25.4")>-1?"novel":"game";this.setData({compType:h,navBarHeight:l,statusBarHeight:s,totalHeight:l+s}),a.recordActionMult(u);var g=e.globalData,d=g.token,m=g.openId;this.hasLogin=!!d,this.browsingHistoryloading=!1,this.hotModulesloading=!1,this.getBrowsingHistory(d),this.getHotModulesData(d,m)},getBrowsingHistory:function(e){},getHotModulesData:function(e,t){var i=this;this.hotModulesloading||(this.hotModulesloading=!0,r.apiSDK.request({url:"https://web.meituan.com/api/entertainment/hotModules",header:{token:e,openId:t},data:{openId:t},success:function(e){var t=e&&e.data||{},r=t.code,a=t.data;if(0===r&&a){var o=a.hotGames,n=a.hotActivities;i.formatData(o,"popularGames"),i.formatData(n,"otherActivity")}},complete:function(){i.hotModulesloading=!1}}))},formatData:function(e,t){var r=this,o=e||{},n=o.title,s=o.horizonKey,c=o.content,p=[],u=[],h=l[t]||{},g=h.reportKey,d=void 0===g?"":g,m=h.maxLimit,v=void 0===m?-1:m;if((c||[]).map((function(e,i){if(!(-1!==v&&i>=v)){var a=e.pic,o=e.name,n=e.itemId,s=e.jumpUrl,c=e.itemType,l=e.buttonDesc,h=e.copywriting,g=e.lastPlayedDesc,d=e.iconPic,m=e.topLabel,f=e.detailLabel,y={pic:a,name:o,iconPic:d,topLabel:m},b={item_index:i,dev_game_id:n||-999,page_source:r.page_source};"browsingHistory"===t?(y.lastPlayedDesc=g,b.item_id=n,b.item_type=c):"popularGames"===t?(y.copywriting=h,y.buttonDesc=l,y.detailLabel=f&&f.slice(0,3)):"otherActivity"===t&&(b.item_id=n,b.item_type=c),p.push(y),u.push({oceanParam:b,jumpUrl:s,hasReport:!1})}})),"popularGames"===t&&"test2"===s){var f=[u[1],u[0]];u[0]=f[0],u[1]=f[1];var y=[p[1],p[0]];p[0]=y[0],p[1]=y[1]}this["_".concat(t,"List")]=u;var b=i(i({},"".concat(t,"Title"),n),"".concat(t,"List"),p);"popularGames"===t&&(b.horizonKey=s);var D=function(){setTimeout((function(){r.initCardObserver(t)}),1e3),d&&a.reduceAction("entertainment_center_".concat(d,"_render"),{type:"render",val:1})};"popularGames"===t&&!this.metricsReport&&this.metricsFMP?(this.metricsReport=!0,this.metricsFMP(b,D)):this.setData(b,D)},refreshPageData:function(){var e=this;this.setData({isNoData:!1},(function(){var t=getApp().globalData,i=t.token,r=t.openId;e.getBrowsingHistory(i),e.getHotModulesData(i,r),e.setData({refreshTag:Date.now()})}))},onClickCard:function(e){var t=(e.currentTarget||{}).dataset||{},i=t.type,r=t.index,n=this["_".concat(i,"List")]||[],s=n[r]||{},c=s.oceanParam,p=s.jumpUrl;if(p){this.report("mc",i,c,!0);var u=(l[i]||{}).reportKey,h=void 0===u?"":u;h&&a.recordAction("entertainment_center_".concat(h,"_navigate"),{type:"navigate"}),this.pageJump(p,(function(){o.hideLoading(),o.showToast({title:"页面跳转失败",icon:"none",duration:1e3});var e=getApp();e&&e.owl&&e.owl.error&&e.owl.error.pushError({sec_category:"娱乐大厅页面跳转失败",content:JSON.stringify({jumpUrl:p,type:i,list:n,index:r}),category:"jsError",level:"info"},!0)}))}},pageJump:function(e,t){var i=getApp().globalData.token;(e.startsWith("plugin://novel")||i?Promise.resolve():getApp().accountSDK.login({waitBack:!0})).then((function(){o.navigateTo({url:e,fail:function(){o.switchTab({url:e,fail:function(){t()}})}})}))},goBack:function(){getCurrentPages().length>1?o.navigateBack():o.reLaunch({url:"/index/pages/mt/mt"})},goToHomePage:function(){o.reLaunch({url:"/index/pages/mt/mt"})},compareVersion:function(e,t){e=e.split("."),t=t.split(".");for(var i=Math.max(e.length,t.length);e.length<i;)e.push("0");for(;t.length<i;)t.push("0");for(var r=0;r<i;r++){var a=parseInt(e[r]),o=parseInt(t[r]);if(a>o)return 1;if(a<o)return-1}return 0},checkPageDataState:function(){var e=this,t=this.createSelectorQuery();t.select(".gmc-container").boundingClientRect(),t.exec((function(t){var i=(t&&t[0]||{}).height,r=void 0===i?0:i,a=(e.data||{}).totalHeight,o=void 0===a?0:a;Math.abs(r-o)<30&&e.setData({isNoData:!0})}))},initCardObserver:function(e){var t=this,i="".concat(e,"Observer");this[i]&&(this[i].disconnect(),this[i]=null),this[i]=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this[i].observe(".page >>> .".concat(e,"Card"),(function(e){if(e&&e.intersectionRatio>0){var r=e&&e.dataset||{},a=r.index,o=r.type,n=t["_".concat(o,"List")]||[],s=n[a]||{},c=s.oceanParam,p=s.hasReport;void 0===p||p||(n[a].hasReport=!0,t.report("mv",o,c,!1)),n.every((function(e){return e.hasReport}))&&(t[i].disconnect(),t[i]=null)}}))},report:function(e,a,o,n){var u="b_group_".concat(c[a],"_").concat(e);"mc"===e?(n&&(r.lxSDK.clearTag(this),r.lxSDK.setTagWithCtx(this,"group",i({},s,t({bid:u},o)))),r.lxSDK.moduleClick(u,o,p)):"mv"===e?r.lxSDK.moduleView(u,o,p):"pv"===e&&r.lxSDK.pageView(s,o)}});
},{isPage:true,isComponent:true,currentFile:'index/pages/entertainment-center/index.js'});require("index/pages/entertainment-center/index.js");